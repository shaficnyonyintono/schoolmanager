from django.db import models


class Staff(models.Model):
    GENDER = [
        ("M", "male"),
        ("F", "female"),
    ]

    DEPARTMENTS = [
        ("SCIE", "SCIENCES"),
        ("ART", "ARTS"),
    ]

    BLOOD_GROUPS = [
        ("A+", "A+"),
        ("A-", "A-"),
        ("B+", "B+"),
        ("B-", "B-"),
        ("AB+", "AB+"),
        ("AB-", "AB-"),
        ("O+", "O+"),
        ("O-", "O-"),
    ]

    firstName = models.CharField(max_length=60)
    lastName = models.CharField(max_length=60)
    emailAddress = models.EmailField(blank=True)
    phoneNumber = models.CharField(max_length=15)
    date_of_birth = models.DateField()
    gender = models.CharField(max_length=1, choices=GENDER)
    employeeId = models.AutoField(unique=True, primary_key=True)
    department = models.CharField(max_length=4, choices=DEPARTMENTS)
    subject = models.CharField(max_length=100)
    years_of_experience = models.IntegerField()
    joiningDate = models.DateTimeField(auto_now_add = True)
    homeAddress = models.CharField(max_length=255)
    emergency_contact_name = models.CharField(max_length=200)
    emergency_phone_number = models.CharField(max_length=15)
    bloodGroup = models.CharField(max_length=3, choices=BLOOD_GROUPS)
    medicalConditions = models.CharField(max_length=255, blank=True)
    updated = models.DateTimeField(auto_now = True)
    def __str__(self):
        return self.firstName


class AddStudent(models.Model):
    GENDER = [
        ("M", "male"),
        ("F", "female"),
    ]

    CLASS = [
        ("S1", "senior1"),
        ("S2", "senior2"),
        ("S3", "senior3"),
        ("S4", "senior4"),
        ("S5", "senior5"),
        ("S6", "senior6"),
    ]

    BLOOD_GROUPS = [
        ("A+", "A+"),
        ("A-", "A-"),
        ("B+", "B+"),
        ("B-", "B-"),
        ("AB+", "AB+"),
        ("AB-", "AB-"),
        ("O+", "O+"),
        ("O-", "O-"),
    ]

    firstName = models.CharField(max_length=60)
    lastName = models.CharField(max_length=60)
    photo = models.ImageField(upload_to = 'images/')
    emailAddress = models.EmailField(blank=True)
    phoneNumber = models.CharField(max_length=15)
    date_of_birth = models.DateField()
    gender = models.CharField(max_length=1, choices=GENDER)
    grade = models.CharField(max_length=2, choices=CLASS)
    studentId = models.AutoField(unique=True, primary_key=True)
    parentName = models.CharField(max_length=200)
    parentPhone = models.CharField(max_length=15)
    parentEmail = models.EmailField(max_length=100, blank=True)
    emergency_contact_name = models.CharField(max_length=200)
    emergency_phone_number = models.CharField(max_length=15)
    homeAddress = models.CharField(max_length=255)
    bloodGroup = models.CharField(max_length=3, choices=BLOOD_GROUPS)
    medicalConditions = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add = True)
    updated_at = models.DateTimeField(auto_now = True)
    def __str__(self):
        return self.firstName






