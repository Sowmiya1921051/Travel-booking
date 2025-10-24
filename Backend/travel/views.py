from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.contrib.auth.models import User
from .models import TravelRequest
from .serializers import RegisterSerializer, TravelRequestSerializer

# --- User Registration ---
class RegisterView(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User registered successfully"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# --- Create Travel Request ---
class TravelRequestCreateView(generics.CreateAPIView):
    serializer_class = TravelRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

# --- User can view their own requests ---
class UserTravelListView(generics.ListAPIView):
    serializer_class = TravelRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # If user is admin, show all requests
        if user.is_staff:
            return TravelRequest.objects.all()
        # Otherwise, show only their own requests
        return TravelRequest.objects.filter(user=user)


# --- Admin only: view all requests ---
class IsStaff(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff

class AdminTravelListView(generics.ListAPIView):
    queryset = TravelRequest.objects.all()
    serializer_class = TravelRequestSerializer
    permission_classes = [IsStaff]

# --- Admin can update status only ---
class AdminTravelDetailView(generics.RetrieveUpdateAPIView):
    queryset = TravelRequest.objects.all()
    serializer_class = TravelRequestSerializer
    permission_classes = [IsStaff]

    def patch(self, request, *args, **kwargs):
        instance = self.get_object()
        status_value = request.data.get("status")
        if status_value in dict(TravelRequest.STATUS_CHOICES).keys():
            instance.status = status_value
            instance.save()
            serializer = self.get_serializer(instance)
            return Response(serializer.data)
        return Response({"error": "Invalid status"}, status=400)
