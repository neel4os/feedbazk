package handler

import (
	"net/http"

	"github.com/labstack/echo/v5"
)

type HttpHandler struct {
}

func NewHttpHandler() *HttpHandler {
	return &HttpHandler{}
}


func (h *HttpHandler) HandleEmailCodes(c *echo.Context) error {
	return c.JSON(http.StatusInternalServerError, map[string]string{"message": "Email codes endpoint"})
}