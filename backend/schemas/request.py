from pydantic import BaseModel, Field


class GenerateRequest(BaseModel):
    scenario: str = Field(..., min_length=1, max_length=1000, description="场景描述")
    request_text: str = Field(..., min_length=1, max_length=500, description="核心诉求")
    user_style: str = Field(..., min_length=1, max_length=200, description="用户风格")


class TweakRequest(BaseModel):
    previous_output: str = Field(..., min_length=1, description="上一次的完整AI输出")
    tweak_instruction: str = Field(..., min_length=1, max_length=500, description="微调指令")
    user_style: str = Field(..., min_length=1, max_length=200, description="用户风格")
