package cmd

import (
	"context"

	"github.com/spf13/cobra"
)

var rootCmd = &cobra.Command{
	Use:   "feedbazk",
	Short: "feedbazk deployment cli",
}

func init() {
	rootCmd.AddCommand(migrationCmd)
	rootCmd.AddCommand(runserverCmd)
}

func Run(ctx context.Context) error {
	if err := rootCmd.ExecuteContext(ctx); err != nil {
		return err
	}
	return nil
}
