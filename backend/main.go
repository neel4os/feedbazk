package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/labstack/echo/v5"
	"resty.dev/v3"
	"github.com/labstack/echo/v5/middleware"
)

func devverifyHandler(c *echo.Context) error {
	bodyBytes, err := io.ReadAll(c.Request().Body)
	if err != nil {
		return err
	}
	// Process the bodyBytes as needed
	client := resty.New()
	defer client.Close()
	resp, err := client.R().
		SetHeader("Content-Type", "application/json").
		SetBody(bodyBytes).
		Post("http://localhost:3000/api/zk/verify")
	println(resp.StatusCode())
	if err != nil {
		return c.JSON(http.StatusBadGateway, map[string]string{"error": "unable to reach verifier"})
	}
	// Process the response as needed
	return c.Blob(resp.StatusCode(), resp.Header().Get("Content-Type"), resp.Bytes())
}

func main() {
	e := echo.New()
	e.Use(middleware.RequestLogger())
	e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
    AllowOrigins: []string{"http://localhost:3000"},
    //AllowMethods: []string{echo.GET, echo.POST, echo.PUT, echo.DELETE, echo.OPTIONS},
    AllowHeaders: []string{echo.HeaderOrigin, echo.HeaderContentType, echo.HeaderAccept, echo.HeaderAuthorization},
}))
	e.GET("/api/health", func(c *echo.Context) error {
		return c.String(200, "OK")
	})
	e.POST("/api/dev/verify", devverifyHandler)
	port := strings.TrimPrefix(os.Getenv("PORT"), ":")
	if port == "" {
		port = "1323"
	}
	if err := e.Start(fmt.Sprintf(":%s", port)); err != nil {
		e.Logger.Error("failed to start server", "error", err)
	}
}
