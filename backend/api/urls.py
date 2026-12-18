
from django.urls import path

from .views import (MovieList,MovieDetail,ReviewNoteList,ReviewNoteDetail,RegisterView,LoginView,LogoutView)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("movies/", MovieList.as_view(), name="movie-list"),
    path("movies/<int:pk>/", MovieDetail.as_view(), name="movie-detail"),
    path("reviews/", ReviewNoteList.as_view(), name="review-list"),
    path("reviews/<int:pk>/", ReviewNoteDetail.as_view(), name="review-detail"),
]
