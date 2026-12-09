package cmd

import (
	"context"
	"errors"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/neel4os/feebazk/backend/common"
	"github.com/neel4os/feebazk/backend/internal/controller"
	"github.com/rs/zerolog"
	"github.com/rs/zerolog/log"
	"github.com/spf13/cobra"
)

var runserverCmd = &cobra.Command{
	Use:   "runserver",
	Short: "Run the feedbazk server",
	RunE: func(cmd *cobra.Command, args []string) error {
		return runServer(cmd.Context())
	},
}


func runServer(ctx context.Context) error {
	config, err := common.LoadConfig()
	if err != nil {
		return errors.Join(ConfigLoadErrr, err)
	}
		if config.DebugLog {
		zerolog.SetGlobalLevel(zerolog.DebugLevel)
		log.Logger = log.Output(zerolog.ConsoleWriter{Out: os.Stderr})
		log.Logger = log.With().Caller().Logger()
		log.Debug().Msg("Debug logging enabled")
	}
	log.Debug().Msg("Starting feedbazk server")
	ctx, stop := signal.NotifyContext(ctx, os.Interrupt, syscall.SIGTERM)
	defer stop()
	contrl := controller.NewController(config)
	contrl.InitComponents()
	contrl.StartComponents(ctx)
	<-ctx.Done()
	log.Debug().Msg("stopping feedbazk server")
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	contrl.StopComponents(shutdownCtx)
	return nil
}