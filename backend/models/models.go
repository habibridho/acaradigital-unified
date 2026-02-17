package models

import (
	"go.mongodb.org/mongo-driver/bson/primitive"
)

// Section represents a single section in a template/event page
type Section struct {
	Type         string `json:"type" bson:"type"`
	Title        string `json:"title,omitempty" bson:"title,omitempty"`
	Subtitle     string `json:"subtitle,omitempty" bson:"subtitle,omitempty"`
	Image        string `json:"image,omitempty" bson:"image,omitempty"`
	Groom        string `json:"groom,omitempty" bson:"groom,omitempty"`
	Bride        string `json:"bride,omitempty" bson:"bride,omitempty"`
	GroomPhoto   string `json:"groomPhoto,omitempty" bson:"groomPhoto,omitempty"`
	BridePhoto   string `json:"bridePhoto,omitempty" bson:"bridePhoto,omitempty"`
	GroomDesc    string `json:"groomDesc,omitempty" bson:"groomDesc,omitempty"`
	BrideDesc    string `json:"brideDesc,omitempty" bson:"brideDesc,omitempty"`
	Date         string `json:"date,omitempty" bson:"date,omitempty"`
	Location     string `json:"location,omitempty" bson:"location,omitempty"`
	Content      string `json:"content,omitempty" bson:"content,omitempty"`
	EventDate    string `json:"eventDate,omitempty" bson:"eventDate,omitempty"`
	VenueName    string `json:"venueName,omitempty" bson:"venueName,omitempty"`
	VenueAddress string `json:"venueAddress,omitempty" bson:"venueAddress,omitempty"`
	VenueMapUrl  string `json:"venueMapUrl,omitempty" bson:"venueMapUrl,omitempty"`
	GroomFather  string `json:"groomFather,omitempty" bson:"groomFather,omitempty"`
	GroomMother  string `json:"groomMother,omitempty" bson:"groomMother,omitempty"`
	BrideFather  string `json:"brideFather,omitempty" bson:"brideFather,omitempty"`
	BrideMother  string `json:"brideMother,omitempty" bson:"brideMother,omitempty"`
}

// TemplateStructure holds the sections of a template
type TemplateStructure struct {
	Sections []Section `json:"sections" bson:"sections"`
}

type Template struct {
	ID           primitive.ObjectID `json:"id,omitempty" bson:"_id,omitempty"`
	Name         string             `json:"name,omitempty" bson:"name,omitempty"`
	Description  string             `json:"description,omitempty" bson:"description,omitempty"`
	PreviewImage string             `json:"preview_image,omitempty" bson:"preview_image,omitempty"`
	Structure    TemplateStructure  `json:"structure" bson:"structure"`
	CreatedAt    primitive.DateTime `json:"created_at,omitempty" bson:"created_at,omitempty"`
}

// EventContent holds the customized sections of an event
type EventContent struct {
	Sections []Section `json:"sections" bson:"sections"`
}

// User represents a registered user
type User struct {
	ID        primitive.ObjectID `json:"id,omitempty" bson:"_id,omitempty"`
	Name      string             `json:"name" bson:"name"`
	Email     string             `json:"email" bson:"email"`
	Password  string             `json:"-" bson:"password"` // "-" hides from JSON output
	CreatedAt primitive.DateTime `json:"created_at,omitempty" bson:"created_at,omitempty"`
}

type Event struct {
	ID          primitive.ObjectID `json:"id,omitempty" bson:"_id,omitempty"`
	UserID      primitive.ObjectID `json:"user_id,omitempty" bson:"user_id,omitempty"`
	Slug        string             `json:"slug,omitempty" bson:"slug,omitempty"`
	Title       string             `json:"title,omitempty" bson:"title,omitempty"`
	TemplateID  string             `json:"template_id,omitempty" bson:"template_id,omitempty"`
	Content     EventContent       `json:"content" bson:"content"`
	IsPublished bool               `json:"is_published" bson:"is_published"`
	CreatedAt   primitive.DateTime `json:"created_at,omitempty" bson:"created_at,omitempty"`
	UpdatedAt   primitive.DateTime `json:"updated_at,omitempty" bson:"updated_at,omitempty"`
}
