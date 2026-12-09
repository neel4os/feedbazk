package common

import (
	"github.com/ilyakaznacheev/cleanenv"
)

type Config struct {
	DatabaseURL  string `env:"DATABASE_URL" env-required:"true"`
	DebugLog     bool   `env:"DEBUG_LOG" env-default:"true"`
	ServerConfig ServerConfig
}

type ServerConfig struct {
	Port int `env:"PORT" env-default:"8080"`
}

func LoadConfig() (*Config, error) {
	var cfg Config
	if err := cleanenv.ReadEnv(&cfg); err != nil {
		return nil, err
	}
	return &cfg, nil
}
