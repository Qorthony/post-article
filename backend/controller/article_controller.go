package controller

import (
	"database/sql"
	"net/http"
	"qorthony/post_article/helper"
	"qorthony/post_article/model/domain"
	"strconv"

	"github.com/gin-gonic/gin"
)

type ArticleController struct {
	DB *sql.DB
}

func NewArticleController(db *sql.DB) *ArticleController {
	return &ArticleController{DB: db}
}

func (ac *ArticleController) Create(c *gin.Context) {
	var post domain.Post

	if err := c.ShouldBindJSON(&post); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	SQL := "INSERT INTO posts (title, content, category, status) VALUES (?, ?, ?, ?)"
	result, err := ac.DB.ExecContext(c, SQL, post.Title, post.Content, post.Category, post.Status)
	helper.PanicIfError(err)

	postID, err := result.LastInsertId()
	helper.PanicIfError(err)

	c.JSON(http.StatusCreated, gin.H{
		"id": postID,
	})
}

func (ac *ArticleController) Get(c *gin.Context) {
	limitStr := c.Query("limit")
	offsetStr := c.Query("offset")

	// Default value
	if limitStr == "" {
		limitStr = "10"
	}
	if offsetStr == "" {
		offsetStr = "0"
	}

	// Validasi limit dan offset harus integer dan positif
	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit < 1 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "limit harus berupa angka positif"})
		return
	}
	offset, err := strconv.Atoi(offsetStr)
	if err != nil || offset < 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "offset harus berupa angka nol atau positif"})
		return
	}

	SQL := "SELECT id, title, content, category, status FROM posts LIMIT ? OFFSET ?"
	rows, err := ac.DB.QueryContext(c, SQL, limit, offset)
	helper.PanicIfError(err)

	var posts []domain.Post
	for rows.Next() {
		var post domain.Post
		if err := rows.Scan(&post.ID, &post.Title, &post.Content, &post.Category, &post.Status); err != nil {
			helper.PanicIfError(err)
		}
		posts = append(posts, post)
	}

	// Ambil total post
	var total int
	err = ac.DB.QueryRowContext(c, "SELECT COUNT(*) FROM posts").Scan(&total)
	helper.PanicIfError(err)

	c.JSON(http.StatusOK, gin.H{
		"total": total,
		"data":  posts,
	})
}

func (ac *ArticleController) GetById(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil || id < 1 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id harus berupa angka positif"})
		return
	}

	SQL := "SELECT id, title, content, category, status FROM posts WHERE id = ?"
	row := ac.DB.QueryRowContext(c, SQL, id)

	var post domain.Post
	if err := row.Scan(&post.ID, &post.Title, &post.Content, &post.Category, &post.Status); err != nil {
		if err == sql.ErrNoRows {
			c.JSON(http.StatusNotFound, gin.H{"error": "Artikel tidak ditemukan"})
		} else {
			helper.PanicIfError(err)
		}
		return
	}

	c.JSON(http.StatusOK, post)
}

func (ac *ArticleController) Update(c *gin.Context) {
	var post domain.Post
	if err := c.ShouldBindJSON(&post); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil || id < 1 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id harus berupa angka positif"})
		return
	}

	SQL := "UPDATE posts SET title = ?, content = ?, category = ?, status = ? WHERE id = ?"
	_, err = ac.DB.ExecContext(c, SQL, post.Title, post.Content, post.Category, post.Status, id)
	if err != nil {
		helper.PanicIfError(err)
	}

	c.JSON(http.StatusOK, gin.H{"message": "Artikel berhasil diperbarui"})
}

func (ac *ArticleController) Delete(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.Atoi(idStr)
	if err != nil || id < 1 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "id harus berupa angka positif"})
		return
	}

	SQL := "UPDATE posts SET status = 'trash' WHERE id = ?"
	_, err = ac.DB.ExecContext(c, SQL, id)
	if err != nil {
		helper.PanicIfError(err)
	}

	c.JSON(http.StatusOK, gin.H{"message": "Artikel berhasil dihapus"})
}
