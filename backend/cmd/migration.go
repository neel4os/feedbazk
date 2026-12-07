package cmd

import (
	"context"
	"errors"
	"os"

	"github.com/neel4os/feebazk/backend/common"
	"github.com/neel4os/feebazk/backend/migration"
	"github.com/rs/zerolog"
	"github.com/rs/zerolog/log"
	"github.com/spf13/cobra"
)

var (
	ConfigLoadErrr             = errors.New("failed to load configuration")
	InvalidMigrationCommandErr = errors.New("invalid migration command must be 'up' or 'down'")
)

var migrationCmd = &cobra.Command{
	Use:   "migrate",
	Short: "Run database migrations",
	Args:  cobra.MaximumNArgs(1),
	RunE: func(cmd *cobra.Command, args []string) error {
		if len(args) > 0 {
			switch args[0] {
			case "up":
				return doMigrate(cmd.Context(), "up")
			case "down":
				return doMigrate(cmd.Context(), "down")
			default:
				return InvalidMigrationCommandErr
			}
		}
		return nil
	},
}

func doMigrate(ctx context.Context, verb string) error {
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
	log.Debug().Msg("Running DB Migration")
	m, err := migration.NewMigration(ctx, config.DatabaseURL)
	if err != nil {
		return errors.Join(ConfigLoadErrr, err)
	}
	switch verb {
	case "down":
		err = m.MigrateDown(ctx)
		if err != nil {
			return errors.Join(ConfigLoadErrr, err)
		}
		return nil
	case "up":
		err = m.MigrateUp(ctx)
		if err != nil {
			return errors.Join(ConfigLoadErrr, err)
		}
		return nil
	default:
		return errors.New("invalid migration command")
	}
}
