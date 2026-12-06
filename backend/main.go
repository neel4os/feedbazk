package main

import (
	"fmt"
	"os"
	"strings"

	"github.com/labstack/echo/v5"
)

func main() {
	e := echo.New()
	e.GET("/api/health", func(c *echo.Context) error {
		return c.String(200, "OK")
	})
	port := strings.TrimPrefix(os.Getenv("PORT"), ":")
	if port == "" {
		port = "8080"
	}
	if err := e.Start(fmt.Sprintf(":%s", port)); err != nil {
		e.Logger.Error("failed to start server", "error", err)
	}
}
