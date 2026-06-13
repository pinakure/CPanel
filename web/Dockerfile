FROM python:3.12-slim

# Evita que Python escriba archivos .pyc y almacene en búfer de salida
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Crear el usuario y grupo 'melodify'
RUN groupadd -r cpanel && useradd -r -g cpanel cpanel

WORKDIR /src/cpanel

# Instalar dependencias como root
COPY requirements.txt /src/cpanel

RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r /src/cpanel/requirements.txt

# Crear estructura necesaria
RUN mkdir -p \
    /static/cpanel \
    /media/cpanel 

# Copiar proyecto directamente con ownership correcto
COPY --chown=cpanel:cpanel . /src/cpanel

# Cambiar a usuario no-root
#USER cpanel

# Ejecutar migraciones, recopilar estáticos y arrancar Gunicorn
CMD ["sh", "-c", "python manage.py makemigrations && python manage.py makemigrations cpanel &&  python manage.py migrate && python manage.py collectstatic --noinput && gunicorn cpanel.wsgi:application --bind 0.0.0.0:8000"]
