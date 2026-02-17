package handlers

import (
	"context"
	"time"

	"acaradigital-backend/db"
	"acaradigital-backend/models"

	"github.com/gofiber/fiber/v2"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

func CreateEvent(c *fiber.Ctx) error {
	collection := db.GetCollection("events")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	var event models.Event
	if err := c.BodyParser(&event); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid request body"})
	}

	event.ID = primitive.NewObjectID()
	event.UserID = c.Locals("user_id").(primitive.ObjectID)
	event.CreatedAt = primitive.NewDateTimeFromTime(time.Now())
	event.UpdatedAt = primitive.NewDateTimeFromTime(time.Now())

	_, err := collection.InsertOne(ctx, event)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.Status(201).JSON(event)
}

// GetEventBySlug returns a PUBLISHED event (public access)
func GetEventBySlug(c *fiber.Ctx) error {
	slug := c.Params("slug")
	collection := db.GetCollection("events")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	var event models.Event
	err := collection.FindOne(ctx, bson.M{"slug": slug, "is_published": true}).Decode(&event)
	if err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Event not found"})
	}

	return c.JSON(event)
}

// PreviewEvent returns an event only if the authenticated user owns it (for preview page)
func PreviewEvent(c *fiber.Ctx) error {
	slug := c.Params("slug")
	userID := c.Locals("user_id").(primitive.ObjectID)

	collection := db.GetCollection("events")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	var event models.Event
	err := collection.FindOne(ctx, bson.M{"slug": slug, "user_id": userID}).Decode(&event)
	if err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Event not found or access denied"})
	}

	return c.JSON(event)
}

func UpdateEvent(c *fiber.Ctx) error {
	id := c.Params("id")
	objID, err := primitive.ObjectIDFromHex(id)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid ID"})
	}

	userID := c.Locals("user_id").(primitive.ObjectID)

	collection := db.GetCollection("events")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	var updateData bson.M
	if err := c.BodyParser(&updateData); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid request body"})
	}

	updateData["updated_at"] = primitive.NewDateTimeFromTime(time.Now())

	// Only allow updating events owned by the authenticated user
	filter := bson.M{"_id": objID, "user_id": userID}
	update := bson.M{"$set": updateData}

	result, err := collection.UpdateOne(ctx, filter, update)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	if result.MatchedCount == 0 {
		return c.Status(404).JSON(fiber.Map{"error": "Event not found or access denied"})
	}

	return c.JSON(fiber.Map{"message": "Event updated successfully"})
}
