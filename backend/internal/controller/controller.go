package controller

import (
	"context"

	"github.com/neel4os/feebazk/backend/common"
)

type Controller struct {
	components []IComponent
	
}

func NewController(cfg *common.Config) *Controller {
	components := make([]IComponent, 0)
	httpComponent := NewHttpComponent(cfg)
	components = append(components, httpComponent)
	return &Controller{
		components: components,
	}
}

func (c *Controller) RegisterComponent(component IComponent) {
	c.components = append(c.components, component)
}

func (c *Controller) InitComponents() {
	for _, component := range c.components {
		component.Init()
	}
}

func (c *Controller) StartComponents(ctx context.Context) {
	for _, component := range c.components {
		go component.Start(ctx)
	}
}

func (c *Controller) StopComponents(ctx context.Context) {
	for _, component := range c.components {
		component.Stop(ctx)
	}
}

