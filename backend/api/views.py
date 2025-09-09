from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .ai.multimodal_processor import MultimodalDermatologyProcessor

PROCESSOR = MultimodalDermatologyProcessor()

@api_view(['POST'])
def analyze_view(request):
    try:
        image = request.FILES.get('image', None)
        audio = request.FILES.get('audio', None)
        text = request.data.get('text', '')
        patient_info = {
            'age': request.data.get('age'),
            'gender': request.data.get('gender'),
            'medical_history': request.data.get('medical_history')
        }

        # Use process_case() instead of analyze()
        result = PROCESSOR.process_case(
            image=image,
            audio=audio,
            text_data=text,
            patient_info=patient_info
        )

        return Response(result, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
