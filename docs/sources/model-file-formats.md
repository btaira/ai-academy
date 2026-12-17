# Source notes: Model file formats (GGUF, MLX, NVFP4)

Backing source for the formats, filename and hardware sections of the **Running Models Locally** module (`llm:localllm`). Transcript and links checked Dec 17, 2026.

**Source:** [GGUF vs MLX vs NVFP4: Which AI Model Should You Download?](https://www.youtube.com/watch?v=8VEFXOXcTgM), Bart Explains Local AI, Nov 17, 2026.

## Where the lesson differs from the video

| Topic | Video | Lesson | Why |
|---|---|---|---|
| 27B model at Q4 | About 15 GB | 16.6 GB | [Unsloth file list](https://huggingface.co/unsloth/Qwen3.8-27B-GGUF/tree/main) |
| Ollama and MLX | In preview on Macs | Default for supported models | [Ollama v0.40.0](https://github.com/ollama/ollama/releases/tag/v0.40.0) |
| NVFP4 on RTX 50 / Spark | Look for NVFP4 | Only with a supported engine | [NVIDIA](https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/) lists TensorRT-LLM and vLLM; [llama.cpp PR 19769](https://github.com/ggml-org/llama.cpp/pull/19769) covers CPU only |
| Room for the conversation | A few GB (4 GB in the example) | Measure at your context length | KV cache scales with context and model |

## Not independently verified
- MLX being faster than GGUF on the same Mac (the lesson labels this unbenchmarked).
- Current NVFP4 GPU support in LM Studio and Ollama builds.
