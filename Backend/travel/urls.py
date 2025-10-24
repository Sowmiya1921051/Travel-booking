from django.urls import path
from travel import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', views.RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('travel/create/', views.TravelRequestCreateView.as_view()),
    path('travel/user/', views.UserTravelListView.as_view()),
    path('travel/admin/', views.AdminTravelListView.as_view()),
    path('travel/admin/<int:pk>/', views.AdminTravelDetailView.as_view()),
]

