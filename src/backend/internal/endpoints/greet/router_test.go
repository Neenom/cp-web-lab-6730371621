package greet

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gofiber/fiber/v3"
	"github.com/stretchr/testify/require"

	"cp-web-template-backend/internal/service"
)

func TestNewRouter(t *testing.T) {
	t.Parallel()

	router := NewRouter(&service.MockService{})
	require.NotNil(t, router)
}

func TestRouterGreetWithName(t *testing.T) {
	t.Parallel()

	appService := &service.MockService{}
	appService.On("Greet", "Ann").Return("Hello, Ann!")

	app := fiber.New()
	NewRouter(appService).Register(app)

	request := httptest.NewRequest(http.MethodGet, "/greet?name=Ann", nil)
	response, err := app.Test(request, fiber.TestConfig{Timeout: 0, FailOnTimeout: false})
	require.NoError(t, err)

	var body map[string]string
	require.NoError(t, json.NewDecoder(response.Body).Decode(&body))
	require.NoError(t, response.Body.Close())

	require.Equal(t, http.StatusOK, response.StatusCode)
	require.Equal(t, "Hello, Ann!", body["message"])
	appService.AssertExpectations(t)
}

func TestRouterGreetDefaultName(t *testing.T) {
	t.Parallel()

	appService := &service.MockService{}
	appService.On("Greet", "").Return("Hello, friend!")

	app := fiber.New()
	NewRouter(appService).Register(app)

	request := httptest.NewRequest(http.MethodGet, "/greet", nil)
	response, err := app.Test(request, fiber.TestConfig{Timeout: 0, FailOnTimeout: false})
	require.NoError(t, err)

	var body map[string]string
	require.NoError(t, json.NewDecoder(response.Body).Decode(&body))
	require.NoError(t, response.Body.Close())

	require.Equal(t, http.StatusOK, response.StatusCode)
	require.Equal(t, "Hello, friend!", body["message"])
	appService.AssertExpectations(t)
}
