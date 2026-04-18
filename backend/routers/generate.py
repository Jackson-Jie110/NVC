from sse_starlette.sse import EventSourceResponse
from fastapi import APIRouter
from schemas.request import GenerateRequest, TweakRequest
from prompts.system_prompt import SYSTEM_PROMPT_TEMPLATE, TWEAK_PROMPT_TEMPLATE
from services.ai_service import call_deepseek_stream

router = APIRouter(prefix="/api")


@router.post("/generate")
async def generate(req: GenerateRequest):
    """首次生成高情商回复"""
    system_prompt = SYSTEM_PROMPT_TEMPLATE.format(
        user_style=req.user_style,
        scenario=req.scenario,
        request=req.request_text,
    )
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": f"场景：{req.scenario}\n核心诉求：{req.request_text}"},
    ]

    async def event_generator():
        async for chunk in call_deepseek_stream(messages):
            yield {"data": chunk}

    return EventSourceResponse(event_generator())


@router.post("/tweak")
async def tweak(req: TweakRequest):
    """快捷微调话术"""
    tweak_prompt = TWEAK_PROMPT_TEMPLATE.format(
        previous_output=req.previous_output,
        tweak_instruction=req.tweak_instruction,
        user_style=req.user_style,
    )
    messages = [
        {"role": "system", "content": tweak_prompt},
        {"role": "user", "content": f"请按照指令微调话术：{req.tweak_instruction}"},
    ]

    async def event_generator():
        async for chunk in call_deepseek_stream(messages):
            yield {"data": chunk}

    return EventSourceResponse(event_generator())
