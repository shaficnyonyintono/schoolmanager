from rest_framework import serializers
from .models import Staff, AddStudent


class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Staff
        fields = "__all__"


class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = AddStudent
        fields = "__all__"
