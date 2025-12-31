from django.urls import path
from . import views

urlpatterns = [
    path("students/", views.all_students, name="all_students"),
    path("student/<int:pk>/", views.student_details, name="student_details"),
    path("teachers/", views.all_teachers, name = "all_teachers"),
    path("teacher/<int:pk>/", views.teacher_details, name = "teacher_details")
]