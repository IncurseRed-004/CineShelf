from django.contrib.auth.models import User
from django.core.validators import URLValidator, MaxValueValidator, MinValueValidator
from django.db import models

safe_url_validator = URLValidator(schemes=["http", "https"])

class Movie(models.Model):
    owner = models.ForeignKey(User,on_delete=models.CASCADE,related_name="movies")
    title = models.CharField(max_length=200)
    director = models.CharField(max_length=150)
    release_year = models.PositiveIntegerField(default=2024)
    genre = models.CharField(max_length=80)
    poster_url = models.URLField(blank=True, null=True, validators=[safe_url_validator])
    platform_label = models.CharField(max_length=80, blank=True, null=True, default='Netflix')
    watch_url = models.URLField(blank=True,null=True, validators=[safe_url_validator])
    watched = models.BooleanField(default=False)
    is_favorite = models.BooleanField(default=False)
    cinematographer = models.CharField(max_length=150, blank=True, default="")
    format_specs = models.CharField(max_length=120, blank=True, default="4K Digital")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.release_year})"

class ReviewNote(models.Model):
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE,related_name='reviews')
    rating = models.DecimalField(max_digits=3,decimal_places=1,default=7.5,validators=[MinValueValidator(1.0), MaxValueValidator(10.0)],)
    favorite_scene = models.CharField(max_length=255, blank=True)
    verdict = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.movie.title} - {self.rating}/10"
