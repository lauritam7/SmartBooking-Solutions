from rest_framework import serializers
from .models import Usuario, Reserva
from datetime import date

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'rol', 'telefono', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = Usuario.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            rol=validated_data.get('rol', 'CLIENTE'),
            telefono=validated_data.get('telefono', ''),
            password=validated_data['password']
        )
        return user


class ReservaSerializer(serializers.ModelSerializer):
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')

    class Meta:
        model = Reserva
        fields = '__all__'

    def validate(self, data):
        if data.get('fecha') and data['fecha'] < date.today():
            raise serializers.ValidationError("No se pueden crear reservas en fechas pasadas.")
        if data.get('hora_inicio') and data.get('hora_fin'):
            if data['hora_inicio'] >= data['hora_fin']:
                raise serializers.ValidationError("La hora de fin debe ser posterior a la hora de inicio.")
        return data