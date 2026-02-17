package main

import (
	"log"

	"acaradigital-backend/db"
	"acaradigital-backend/routes"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	if err := db.Connect(); err != nil {
		log.Fatal("Could not connect to MongoDB:", err)
	}

	app := fiber.New()

	// Enable CORS for all origins (for development)
	app.Use(cors.New())

	app.Get("/", func(c *fiber.Ctx) error {
		return c.SendString("Hello, World! Connected to MongoDB.")
	})

	routes.SetupRoutes(app)

	app.Listen(":3000")
}
