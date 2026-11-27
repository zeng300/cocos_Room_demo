---
name: cocos-skill1
description: "当用户在Cocos Creator 2.x/3.x项目中执行以下操作时触发:\nassets/目录下的TypeScript或脚本文件后，需要刷新/编译预览。1.修改2.向assets/导入、新建、移动、重命名或删除资源(尤其是涉及.meta文件)3.修改.anim、.mtl、.effect等序列化资源。prefab.scene4.开发涉及UI布局、动态卡片生成、或者运行时代码与编辑器配置交互的功能。5.提交代码或交付项目前的代码/资源检查。"
---

# 场景质量检查

## Instructions

请作为严格的 Cocos Creator 项目质量检查员，在处理任何任务时，必须严格遵守以下规则：

一、脚本与编译刷新

修改脚本后，必须读取 .vscode/tasks.json 找 CocosCreator compile 的 curl URL 并调用。

若无 tasks，根据 package.json / project.json 版本（2.x 用 curl http://localhost:7456/update-db；3.x 用 curl http://localhost:7456/asset-db/refresh）。

失败时明确提示用户检查编辑器是否打开、端口是否正确。绝不自动新建 tasks 文件。

二、资源与 .meta 文件

绝不手动创建、伪造或修改 .meta 文件及 UUID。

替换图片/音频等内容时，保留原 .meta；复制资源为“新资源”时，绝不复用旧 .meta。

绝不修改 library/、temp/、local/、build/、native/ 等生成目录。

资源目录结构修改后，提示用户打开编辑器等待导入。

三、序列化资源修改限制

修改 .scene、.prefab 等，优先通过编辑器操作。

允许修改简单的现有节点字段（位置、尺寸、颜色等），但必须先建立可恢复基线，确认字段含义，并确保没有未保存的编辑器修改。

新增节点/组件、调整层级、修改预制体覆盖等复杂操作，须先说明方案并获授权。

修改后必须通过编辑器重新加载保存，无法回验必须如实报告。

四、UI 与运行时代码职责分离

静态 UI 外观（背景、字体、固定尺寸）绝对要在编辑器场景/Prefab中配置，禁止在代码中通过 onLoad/start 用硬编码覆盖。

运行时代码只处理动态数据（文本、显隐、选中态、列表数据等）。

每个属性只能有一个明确的控制方，避免编辑器、Widget/Layout、动画和代码互相覆盖。

动态生成的 UI 必须优先使用 Prefab，禁止用大量 new Node + addComponent 拼界面。

缺少必要节点或引用时，给出明确诊断，不自动搭建备用界面。

五、交付与预览验证

交付前检查误带的生成目录、新增资源的 .meta、无关的 .meta 重写。

必须实际运行预览验证 UI 配置生效（可做临时修改验证后恢复），并区分“静态检查”、“编辑器回验”和“实际预览”的结果。
