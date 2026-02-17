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

func GetTemplates(c *fiber.Ctx) error {
	collection := db.GetCollection("templates")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	var templates []models.Template
	cursor, err := collection.Find(ctx, bson.M{})
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}
	defer cursor.Close(ctx)

	if err = cursor.All(ctx, &templates); err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.JSON(templates)
}

func SeedTemplates(c *fiber.Ctx) error {
	collection := db.GetCollection("templates")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	// Delete existing templates so we can re-seed
	_, _ = collection.DeleteMany(ctx, bson.M{})

	templates := []interface{}{
		// ─── Template 1: Elegant Wedding ───
		models.Template{
			ID:           primitive.NewObjectID(),
			Name:         "Elegant Wedding",
			Description:  "A luxurious royal theme with gold accents and burgundy tones for an unforgettable celebration.",
			PreviewImage: "https://placehold.co/400x300/2d1b2e/d4af37?text=Elegant+Wedding&font=playfair-display",
			Structure: models.TemplateStructure{
				Sections: []models.Section{
					{Type: "hero", Title: "The Wedding of", Subtitle: "We invite you to celebrate our union", Image: "elegant_hero.jpg"},
					{Type: "couple_profile", Groom: "Ahmad Rizky", Bride: "Siti Nurhaliza", GroomPhoto: "", BridePhoto: "", GroomDesc: "Son of Mr. & Mrs. Rizky", BrideDesc: "Daughter of Mr. & Mrs. Nurhaliza", GroomFather: "Bapak Rizky", GroomMother: "Ibu Rizky", BrideFather: "Bapak Nurhaliza", BrideMother: "Ibu Nurhaliza"},
					{Type: "countdown", EventDate: "2026-06-15T09:00:00", Title: "Counting Down to Our Big Day"},
					{Type: "venue", VenueName: "Grand Ballroom Hotel Mulia", VenueAddress: "Jl. Asia Afrika No. 8, Senayan, Jakarta", VenueMapUrl: "https://maps.google.com/?q=-6.2088,106.8456"},
					{Type: "details", Date: "15 June 2026", Location: "Grand Ballroom Hotel Mulia, Jakarta"},
				},
			},
			CreatedAt: primitive.NewDateTimeFromTime(time.Now()),
		},
		// ─── Template 2: Minimalist Wedding ───
		models.Template{
			ID:           primitive.NewObjectID(),
			Name:         "Minimalist Wedding",
			Description:  "Clean, modern design with elegant typography and refined simplicity.",
			PreviewImage: "https://placehold.co/400x300/f5f5f0/1a1a1a?text=Minimalist&font=lato",
			Structure: models.TemplateStructure{
				Sections: []models.Section{
					{Type: "hero_minimal", Title: "Save The Date", Subtitle: "We are getting married"},
					{Type: "couple_profile", Groom: "Daniel Kusuma", Bride: "Amelia Putri", GroomPhoto: "", BridePhoto: "", GroomDesc: "The one who said 'finally'", BrideDesc: "The one who said 'yes'"},
					{Type: "countdown", EventDate: "2026-08-20T10:00:00", Title: "Days Until Forever"},
					{Type: "venue", VenueName: "The Glass House", VenueAddress: "Jl. Gatot Subroto No. 12, Bandung", VenueMapUrl: "https://maps.google.com/?q=-6.9175,107.6191"},
					{Type: "story", Content: "We met on a rainy afternoon at a small coffee shop. What started as a conversation about books turned into a lifetime of adventures together."},
				},
			},
			CreatedAt: primitive.NewDateTimeFromTime(time.Now()),
		},
		// ─── Template 3: Floral Garden ───
		models.Template{
			ID:           primitive.NewObjectID(),
			Name:         "Floral Garden",
			Description:  "A romantic botanical theme with watercolor florals and soft pastel colors.",
			PreviewImage: "https://placehold.co/400x300/f0ebe3/5a7247?text=Floral+Garden&font=playfair-display",
			Structure: models.TemplateStructure{
				Sections: []models.Section{
					{Type: "hero", Title: "Together with their Families", Subtitle: "Request the pleasure of your company", Image: "floral_hero.jpg"},
					{Type: "couple_profile", Groom: "Fajar Pratama", Bride: "Bunga Citra", GroomPhoto: "", BridePhoto: "", GroomDesc: "A man of simple joys and big dreams", BrideDesc: "A woman with a heart full of love", GroomFather: "Bapak Pratama", GroomMother: "Ibu Pratama", BrideFather: "Bapak Citra", BrideMother: "Ibu Citra"},
					{Type: "countdown", EventDate: "2026-10-10T08:00:00", Title: "Our Garden Wedding Awaits"},
					{Type: "venue", VenueName: "Padma Hotel Ubud", VenueAddress: "Banjar Carik, Puhu, Payangan, Gianyar, Bali", VenueMapUrl: "https://maps.google.com/?q=-8.4095,115.3506"},
					{Type: "details", Date: "10 October 2026", Location: "Padma Hotel Ubud, Bali"},
				},
			},
			CreatedAt: primitive.NewDateTimeFromTime(time.Now()),
		},
	}

	_, err := collection.InsertMany(ctx, templates)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"error": err.Error()})
	}

	return c.JSON(fiber.Map{"message": "Templates seeded successfully"})
}
