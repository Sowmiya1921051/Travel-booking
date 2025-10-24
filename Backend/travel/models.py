from django.db import models
from django.contrib.auth.models import User

class TravelRequest(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected')
    ]

    TRANSPORT_CHOICES = [
        ('Flight', 'Flight'),
        ('Train', 'Train'),
        ('Bus', 'Bus'),
        ('Car', 'Car'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    departure = models.CharField(max_length=100, default="Unknown")          # default added
    destination = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()
    transport_mode = models.CharField(max_length=20, choices=TRANSPORT_CHOICES, default="Flight")  # default added
    adults = models.PositiveIntegerField(default=1)                          # default added
    children = models.PositiveIntegerField(default=0)                        # default added
    infants = models.PositiveIntegerField(default=0)                         # default added
    reason = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')

    def __str__(self):
        return f"{self.user.username} - {self.destination}"
