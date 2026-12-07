package main

import (
	"context"
	"embed"
	"github.com/neel4os/feebazk/backend/cmd"
)


//go:embed migration/*.sql
var embedMigrations embed.FS

func main() {
	ctx := context.Background()
	ctx = context.WithValue(ctx, "embedMigrations", embedMigrations)
	if err := cmd.Run(ctx); err != nil {
		panic(err)
	}
}
