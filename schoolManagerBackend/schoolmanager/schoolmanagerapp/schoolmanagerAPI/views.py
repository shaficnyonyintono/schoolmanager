from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import AddStudent, Staff
from .serializers import StudentSerializer,TeacherSerializer

@api_view(['GET','POST'])
def all_students(request):
    if request.method == 'GET':
        students = AddStudent.objects.all()
        serializer = StudentSerializer(students, many = True)
        return Response(serializer.data, status = status.HTTP_200_OK)
    elif request.method == 'POST':
        serializer = StudentSerializer(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status = status.HTTP_201_CREATED)
        return Response(serializer.errors, status = status.HTTP_400_BAD_REQUEST)

@api_view(['GET','PUT','DELETE'])
def student_details(request,pk):
    try:
         student = AddStudent.objects.get(pk =pk)
    except AddStudent.DoesNotExist:
        return Response(status = status.HTTP_404_NOT_FOUND)
    if request.method == 'GET':
        serializer = StudentSerializer(student)
        return Response(serializer.data, status = status.HTTP_200_OK)
    elif request.method =='PUT':
        serializer = StudentSerializer(student, data = request.data, partial = True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status = status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        student.delete()
        return Response(status = status.HTTP_204_NO_CONTENT)
@api_view(['GET','POST'])
def all_teachers(request):
    if request.method == 'GET':
        teachers = Staff.objects.all()
        serializer = TeacherSerializer(teachers, many = True)
        return Response(serializer.data, status = status.HTTP_200_OK)
    elif request == 'POST':
        serializer = TeacherSerializer(data = request.data)
        if serializer.is_valid|():
            serializer.save()
            return Response(serializer.data, status = status.HTTP_201_CREATED)
        return Response(serializer.errors, status = status.HTTP_201_CREATED)
@api_view(['GET','PUT','DELETE'])
def teacher_details(request, pk):
    try:
        teacher = Staff.objects.get(pk = pk)
    except AddTeacher.DoesNotExist:
        return Response(status = status.HTTP_404_NOT_FOUND)
    if request.method == 'GET':
        serializer = TeacherSerializer(teacher)
        return Response(serializer.data, status = status.HTTP_200_OK)
    elif request.method == 'PUT':
        serializer = TeacherSerializer(teacher, data = request.data, partial = True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status = status.HTTP_201_CREATED)
        return Response(serilaizer.errors, status = status.HTTP_400_BAD_REQUEST)
    elif request.method == 'DELETE':
        student.delete()
        return Response(status = status.HTTP_204_NO_CONTENT)







# Create your views here.
