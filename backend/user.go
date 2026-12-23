package main

var users = []User{
	{Name: "Foo Bar1", CreateDate: "2020-10-01", PasswordChangedDate: "2021-10-01", LastAccessDate: "2025-01-04", MFA: true},
	{Name: "Foo1 Bar1", CreateDate: "2019-09-20", PasswordChangedDate: "2019-09-23", LastAccessDate: "2025-02-08", MFA: false},
	{Name: "Foo2 Bar2", CreateDate: "2022-02-03", PasswordChangedDate: "2022-02-03", LastAccessDate: "2025-02-12", MFA: false},
	{Name: "Foo3 Bar3", CreateDate: "2023-03-07", PasswordChangedDate: "2023-03-09", LastAccessDate: "2022-01-03", MFA: true},
	{Name: "Foo Bar4", CreateDate: "2018-04-08", PasswordChangedDate: "2020-04-12", LastAccessDate: "2022-10-04", MFA: false},
	{Name: "Human1", CreateDate: "2018-04-08", PasswordChangedDate: "2024-06-02", LastAccessDate: "2025-01-03", MFA: true},
	{Name: "Human2", CreateDate: "2018-04-08", PasswordChangedDate: "2022-08-22", LastAccessDate: "2025-05-03", MFA: false},
	{Name: "Human3", CreateDate: "2025-04-08", PasswordChangedDate: "2024-06-02", LastAccessDate: "2025-05-23", MFA: true},
}
