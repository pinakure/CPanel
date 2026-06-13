from django.contrib import admin
from django.urls import path, include
from django.contrib.auth.decorators import login_required  
from cpanel.views import dashboard

urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('allauth.urls')),
    
    path('', login_required(dashboard), name='dashboard'),
]