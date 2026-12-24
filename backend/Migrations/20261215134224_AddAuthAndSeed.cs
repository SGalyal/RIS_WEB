using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SKID2.Server.Migrations
{
    /// <inheritdoc />
    public partial class AddAuthAndSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "birth_date",
                table: "employee",
                type: "date",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "email",
                table: "employee",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "first_name",
                table: "employee",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "last_name",
                table: "employee",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "login",
                table: "employee",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "middle_name",
                table: "employee",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "password",
                table: "employee",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "phone",
                table: "employee",
                type: "nvarchar(50)",
                maxLength: 50,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "role",
                table: "employee",
                type: "nvarchar(50)",
                maxLength: 50,
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_employee_login",
                table: "employee",
                column: "login",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_employee_login",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "birth_date",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "email",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "first_name",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "last_name",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "login",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "middle_name",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "password",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "phone",
                table: "employee");

            migrationBuilder.DropColumn(
                name: "role",
                table: "employee");
        }
    }
}
