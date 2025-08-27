package main

import (
	"qorthony/post_article/app"
	"qorthony/post_article/controller"

	"github.com/gin-gonic/gin"
	_ "github.com/go-sql-driver/mysql"
)

func main() {
	db := app.NewDB()
	articleController := controller.NewArticleController(db)

	router := gin.Default()

	// Middleware CORS sederhana
	router.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Origin, Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	router.GET("/", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"message": "Hello World",
		})
	})

	router.POST("/api/article", articleController.Create)
	router.GET("/api/article", articleController.Get)
	router.GET("/api/article/:id", articleController.GetById)
	router.PATCH("/api/article/:id", articleController.Update)
	router.DELETE("/api/article/:id", articleController.Delete)

	router.Run("localhost:8080")
}
