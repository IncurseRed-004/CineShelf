from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import Movie, ReviewNote

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True,validators=[validate_password])
    email = serializers.EmailField(required=True, allow_blank=False)

    class Meta:
        model =User
        fields= ['id','username','email','password']

    def create(self,validated_data):
        user =User.objects.create_user(
            username =validated_data['username'],
            email =validated_data.get('email', ''),
            password =validated_data['password']
        )
        return user

class MovieSerializer(serializers.ModelSerializer):

    class Meta:
        model = Movie
        fields = '__all__'
        read_only_fields = ['owner', 'created_at']

class ReviewNoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = ReviewNote
        fields = '__all__'

    def validate_movie(self, movie):
        request = self.context.get('request')
        if request and movie.owner != request.user:
            raise serializers.ValidationError(
                "You cannot review another user's movie."
            )
        return movie