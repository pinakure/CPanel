from django.db import models

class Server(models.Model):
    name        = models.CharField(max_length=64, default='')
    ip          = models.CharField(max_length=16, default='0.0.0.0')
    port        = models.CharField(max_length=16, default='80')
    hostname    = models.CharField(max_length=64, default='iskarion.ddns.net')
    depends_on  = models.ForeignKey('server', null=True, blank=True, on_delete=models.SET_NULL)
    wip         = models.BooleanField(default=True)
    readme      = models.BooleanField(default=False)
    running     = models.BooleanField(default=False)
    working     = models.BooleanField(default=False)

    def __str__(self):
        return f'{"✔" if not self.wip else "❌"}{"📕" if not self.readme else "📗"}{"🛑" if not self.running else "🏃‍♂️"} {self.name} ({self.hostname}) '