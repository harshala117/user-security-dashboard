package main

import (
	"encoding/json"
	"log"
	"net/http"
	"time"
)

func calculateDays(date string, now time.Time) (int, error) {
	d, err := time.Parse("2006-01-02", date)
	if err != nil {
		return 0, err
	}
	y, m, day := now.Date()
	today := time.Date(y, m, day, 0, 0, 0, 0, time.UTC)
	return int(today.Sub(d).Hours() / 24), nil
}

func usersHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	now := time.Now()
	result := []User{}

	for _, u := range users {
		var err error
		if u.DaysSinceChange, err = calculateDays(u.PasswordChangedDate, now); err != nil {
			http.Error(w, "invalid user data", http.StatusInternalServerError)
			return
		}
		if u.DaysSinceAccess, err = calculateDays(u.LastAccessDate, now); err != nil {
			http.Error(w, "invalid user data", http.StatusInternalServerError)
			return
		}
		result = append(result, u)
	}

	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(result); err != nil {
		log.Println("could not write response:", err)
	}
}

func main() {
	http.HandleFunc("/api/users", usersHandler)
	log.Println("Server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
