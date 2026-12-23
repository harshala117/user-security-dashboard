package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestCalculateDays(t *testing.T) {
	// 8 PM in Dallas is already the next day in UTC.
	dallas := time.FixedZone("CDT", -5*60*60)
	now := time.Date(2025, 5, 18, 20, 0, 0, 0, dallas)

	tests := []struct {
		name    string
		date    string
		want    int
		wantErr bool
	}{
		{"today", "2025-05-18", 0, false},
		{"30 days ago", "2025-04-18", 30, false},
		{"Foo Bar1 password", "2021-10-01", 1325, false},
		{"invalid date", "not-a-date", 0, true},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := calculateDays(tc.date, now)
			if (err != nil) != tc.wantErr {
				t.Fatalf("error = %v, wantErr = %v", err, tc.wantErr)
			}
			if got != tc.want {
				t.Errorf("got %d days, want %d", got, tc.want)
			}
		})
	}
}

func TestUsersHandler(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/api/users", nil)
	rec := httptest.NewRecorder()

	usersHandler(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}

	var got []User
	if err := json.NewDecoder(rec.Body).Decode(&got); err != nil {
		t.Fatalf("response is not valid JSON: %v", err)
	}
	if len(got) != 8 {
		t.Errorf("got %d users, want 8", len(got))
	}
}

func TestUsersHandlerRejectsPost(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/api/users", nil)
	rec := httptest.NewRecorder()

	usersHandler(rec, req)

	if rec.Code != http.StatusMethodNotAllowed {
		t.Errorf("status = %d, want 405", rec.Code)
	}
}
