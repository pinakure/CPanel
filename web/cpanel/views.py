from django.shortcuts import render
import requests
import docker

class Server:
    def __init__(self, client, container):
        self.log_size   = 100
        self.client     = client
        self.container  = container
        self.hostname   = self.container.attrs['Config']['Hostname']
        self.name       = self.container.name
        self.logs       = self.container.logs(tail=self.log_size).decode('utf-8', errors='ignore') # decode logs bytes to string
        self.status     = None
        self.checkStatus()

    def to_dict(self):
        """Convierte los atributos estrictamente a tipos válidos para JSON"""
        return {
            'name'      : str(self.name),
            'hostname'  : str(self.hostname),
            'status'    : str(self.status),
            'logs'      : str(self.logs)
        }
    
    def checkStatus(self):
        self.container.reload()
        self.status = self.container.status

def dashboard(request):
    client = docker.from_env()
    servers_list = []
    
    for container in client.containers.list():
        server_instance = Server(client, container)
        servers_list.append(server_instance.to_dict())
        
    return render(request, 'base.html', context={'servers': servers_list})