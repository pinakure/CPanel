from django.contrib import admin
from .models import Server



@admin.register(Server)
class ServerAdmin(admin.ModelAdmin):
    list_display = ('name', 'hostname', 'COMPLETE', 'WORKS', 'README', )
    ordering = ('-wip', '-working', 'readme') 
    def COMPLETE(self, obj): return '✅' if not obj.wip else '🟥'
    def WORKS(self, obj): return '✅' if obj.working else '🟥'
    def README(self, obj): return '📗' if obj.readme else '📕'