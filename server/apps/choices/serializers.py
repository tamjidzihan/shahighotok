from rest_framework import serializers


class ChoiceOptionSerializer(serializers.Serializer):
    id = serializers.UUIDField()
    value = serializers.CharField()
    label = serializers.CharField()
    sort_order = serializers.IntegerField()
    requires_custom_answer = serializers.BooleanField()
    country = serializers.DictField(required=False)


class ChoiceCategorySerializer(serializers.Serializer):
    name = serializers.CharField()
    label = serializers.CharField()
    description = serializers.CharField()
    is_required = serializers.BooleanField()
    allow_custom = serializers.BooleanField()
    custom_choice_config = serializers.DictField()
    options = ChoiceOptionSerializer(many=True)


class ChoiceRelationshipSerializer(serializers.Serializer):
    parent_category = serializers.CharField()
    parent_option_id = serializers.UUIDField()
    child_category = serializers.CharField()
    child_option_id = serializers.UUIDField()
    sort_order = serializers.IntegerField()


class ChoicesResponseSerializer(serializers.Serializer):
    categories = ChoiceCategorySerializer(many=True)
    relationships = ChoiceRelationshipSerializer(many=True)
    configurations = serializers.DictField()
