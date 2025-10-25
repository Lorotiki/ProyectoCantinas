package utils

import (
	"strconv"

	"github.com/gin-gonic/gin"
)

func ParseIDParam(context *gin.Context) (uint, error) {
	idParam := context.Param("id")
	parsedID, err := strconv.ParseUint(idParam, 10, 64)
	if err != nil {
		return 0, err
	}
	return uint(parsedID), nil
}
