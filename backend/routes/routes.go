package routes

import (
	"acaradigital-backend/handlers"
	"acaradigital-backend/middleware"

	"github.com/gofiber/fiber/v2"
)

func SetupRoutes(app *fiber.App) {
	api := app.Group("/api")

	// Auth (public)
	auth := api.Group("/auth")
	auth.Post("/register", handlers.Register)
	auth.Post("/login", handlers.Login)
	auth.Get("/me", middleware.AuthRequired, handlers.GetMe)

	// Templates (public)
	api.Get("/templates", handlers.GetTemplates)
	api.Post("/templates/seed", handlers.SeedTemplates)

	// Events
	api.Get("/events/:slug", handlers.GetEventBySlug)                                // Public: only published events
	api.Get("/events/:slug/preview", middleware.AuthRequired, handlers.PreviewEvent) // Protected: owner only
	api.Post("/events", middleware.AuthRequired, handlers.CreateEvent)               // Protected
	api.Put("/events/:id", middleware.AuthRequired, handlers.UpdateEvent)            // Protected
}
