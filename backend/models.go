package main

type User struct {
	Name                string `json:"name"`
	CreateDate          string `json:"createDate"`
	PasswordChangedDate string `json:"passwordChangedDate"`
	LastAccessDate      string `json:"lastAccessDate"`
	MFA                 bool   `json:"mfa"`
	DaysSinceChange     int    `json:"daysSinceChange"`
	DaysSinceAccess     int    `json:"daysSinceAccess"`
}
