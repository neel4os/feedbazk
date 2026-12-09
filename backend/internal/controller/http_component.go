package controller

import (
	"context"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/labstack/echo/v5"
	"github.com/labstack/echo/v5/middleware"
	"github.com/neel4os/feebazk/backend/common"
	"github.com/neel4os/feebazk/backend/internal/handler"
	"github.com/rs/zerolog"
	"github.com/rs/zerolog/log"
)

type IComponent interface {
	Init()
	Start(ctx context.Context)
	Stop(ctx context.Context)
}

type HttpComponent struct {
	e *echo.Echo
	config *common.Config
	s *http.Server
}

func NewHttpComponent(config *common.Config) *HttpComponent {
	return &HttpComponent{
		config: config,
		// Initialize fields if necessary
	}
}

// Init implements [IComponent].
func (h *HttpComponent) Init() {
	h.e = echo.New()
	logger := zerolog.New(os.Stderr).With().Timestamp().Logger()
	h.e.Use(middleware.RequestLoggerWithConfig(middleware.RequestLoggerConfig{
		LogURI:      true,
		LogStatus:   true,
		LogMethod:   true,
		HandleError: true,
		LogValuesFunc: func(c *echo.Context, v middleware.RequestLoggerValues) error {
			if v.Error != nil {
				logger.Error().Err(v.Error).Str("method", v.Method).Str("uri", v.URI).Int("status", v.Status).Msg("HTTP request error")
			} else {
				logger.Info().Str("method", v.Method).Str("uri", v.URI).Int("status", v.Status).Msg("HTTP request")
			}
			return nil
		},
	}))
	h.e.Use(middleware.Recover())
	h.e.Use(middleware.RequestID())
	h.e.Use(middleware.CORS("http://localhost:3000"))
	httpHandler := handler.NewHttpHandler()
	h.e.POST("/api/email-codes", httpHandler.HandleEmailCodes)
}

// Start implements [IComponent].
func (h *HttpComponent) Start(ctx context.Context) {
	port := strings.TrimPrefix(strconv.Itoa(h.config.ServerConfig.Port), ":")
	if port == "" {
		port = "8080" // Default port if not specified
	}
	h.s = &http.Server{
		Addr: ":" + port,
		Handler: h.e,
	}
	err := h.s.ListenAndServe()
	if err != nil && err != http.ErrServerClosed {
		log.Error().Err(err).Msg("Failed to start HTTP server")
	}
}

// Stop implements [IComponent].
func (h *HttpComponent) Stop(ctx context.Context) {
	if err := h.s.Shutdown(ctx); err != nil {
		log.Error().Err(err).Msg("Failed to gracefully shutdown HTTP server")
	}
}

var _ IComponent = (*HttpComponent)(nil) // Ensure HttpComponent implements IComponent
