package migration

import (
	"context"
	"database/sql"
	"embed"

	_ "github.com/jackc/pgx/v5/stdlib"
	"github.com/pressly/goose/v3"
	"github.com/rs/zerolog/log"
)

const (
	ErrorMigrationUp   = "failed to migrate up"
	ErrorMigrationDown = "failed to migrate down"
)

type Migration struct {
	db        *sql.DB
	embedName embed.FS
}

func NewMigration(ctx context.Context, dsn string) (*Migration, error) {
	db, err := sql.Open("pgx", dsn)
	if err != nil {
		return nil, err
	}
	embedName := ctx.Value("embedMigrations").(embed.FS)
	return &Migration{
		db:        db,
		embedName: embedName,
	}, nil
}

func (m *Migration) MigrateUp(ctx context.Context) error {
	defer m.db.Close()
	goose.SetBaseFS(m.embedName)
	if err := goose.Up(m.db, "migration"); err != nil {
		log.Error().Err(err).Msg(ErrorMigrationUp)
		return err
	}
	return nil
}

func (m *Migration) MigrateDown(ctx context.Context) error {
	defer m.db.Close()
	goose.SetBaseFS(m.embedName)
	if err := goose.Down(m.db, "migration"); err != nil {
		log.Error().Err(err).Msg(ErrorMigrationDown)
		return err
	}
	return nil
}
