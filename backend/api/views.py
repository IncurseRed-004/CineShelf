
from django.contrib.auth.models import User
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Movie, ReviewNote
from .serializers import (
    MovieSerializer,
    ReviewNoteSerializer,
    RegisterSerializer
)


class RegisterView(generics.CreateAPIView):

    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'message': 'Registration successful',
            'token': token.key,
            'user_id': user.id,
            'username': user.username
        })


class LoginView(ObtainAuthToken):

    permission_classes = [AllowAny]


class LogoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()

        return Response({
            'message': 'Logged out successfully'
        })


class MovieList(generics.ListCreateAPIView):

    serializer_class = MovieSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Movie.objects.filter(
            owner=self.request.user
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class MovieDetail(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = MovieSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Movie.objects.filter(owner=self.request.user)


class ReviewNoteList(generics.ListCreateAPIView):

    serializer_class = ReviewNoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ReviewNote.objects.filter(
            movie__owner=self.request.user
        ).order_by('-created_at')


class ReviewNoteDetail(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = ReviewNoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ReviewNote.objects.filter(
            movie__owner=self.request.user
        )
