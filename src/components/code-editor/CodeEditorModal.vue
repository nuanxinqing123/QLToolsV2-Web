<template>
    <a-modal
        v-model:visible="visibleValue"
        :title="title"
        width="90%"
        :footer="false"
        unmount-on-close
        @cancel="handleCancel"
    >
        <div class="code-editor-modal">
            <!-- 工具栏 -->
            <div class="toolbar">
                <a-space>
                    <a-button type="primary" @click="handleSave">
                        <template #icon>
                            <icon-save />
                        </template>
                        保存
                    </a-button>
                    <!-- <a-button @click="handleFormat">
                        <template #icon>
                            <icon-code />
                        </template>
                        格式化代码
                    </a-button> -->
                    <a-button @click="handleCancel">
                        <template #icon>
                            <icon-close />
                        </template>
                        取消
                    </a-button>
                </a-space>
                
                <a-space>
                    <span class="theme-label">主题:</span>
                    <a-select v-model="currentTheme" style="width: 150px;">
                        <a-option
                            v-for="theme in AVAILABLE_THEMES"
                            :key="theme.value"
                            :value="theme.value"
                        >
                            {{ theme.label }}
                        </a-option>
                    </a-select>
                </a-space>
            </div>
            
            <!-- 代码编辑器 -->
            <div class="editor-container">
                <CodeEditor
                    v-model:value="codeContent"
                    language="javascript"
                    :theme="currentTheme"
                    :height="editorHeight"
                    :options="editorOptions"
                    @editorDidMount="handleEditorMount"
                />
            </div>
        </div>
    </a-modal>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { CodeEditor } from 'monaco-editor-vue3';
import { Message } from '@arco-design/web-vue';
import { IconSave, IconCode, IconClose } from '@arco-design/web-vue/es/icon';
import { getEditorTheme, setEditorTheme, AVAILABLE_THEMES } from '@/utils/editorTheme';

// 定义 props
const props = defineProps({
    visible: {
        type: Boolean,
        default: false,
    },
    modelValue: {
        type: String,
        default: '',
    },
    title: {
        type: String,
        default: 'JavaScript 代码编辑器',
    },
});

// 定义 emits
const emit = defineEmits(['update:visible', 'update:modelValue', 'save']);

// 双向绑定 visible
const visibleValue = computed({
    get() {
        return props.visible;
    },
    set(value) {
        emit('update:visible', value);
    },
});

// 代码内容
const codeContent = ref('');
// 从 localStorage 读取保存的主题设置
const currentTheme = ref(getEditorTheme());
const editorInstance = ref(null);

// 监听 modelValue 变化
watch(
    () => props.modelValue,
    (newVal) => {
        codeContent.value = newVal || '';
    },
    { immediate: true }
);

// 监听主题变化,保存到 localStorage 并更新编辑器主题
watch(currentTheme, (newTheme) => {
    setEditorTheme(newTheme);
    // 强制更新编辑器主题
    if (editorInstance.value) {
        // 使用 Monaco Editor 的 API 更新主题
        const monaco = window.monaco;
        if (monaco) {
            monaco.editor.setTheme(newTheme);
        }
    }
});

// 编辑器高度
const editorHeight = computed(() => {
    return window.innerHeight - 200 + 'px';
});

// 编辑器配置
const editorOptions = computed(() => ({
    fontSize: 14,
    minimap: {
        enabled: true, // 启用小地图
    },
    automaticLayout: true,
    scrollBeyondLastLine: false,
    lineNumbers: 'on',
    glyphMargin: true,
    folding: true,
    lineDecorationsWidth: 10,
    lineNumbersMinChars: 3,
    renderLineHighlight: 'all',
    contextmenu: true,
    selectOnLineNumbers: true,
    roundedSelection: false,
    cursorStyle: 'line',
    wordWrap: 'on',
    tabSize: 2,
    insertSpaces: true,
    // JavaScript 智能提示配置
    quickSuggestions: {
        other: true,      // 其他位置的快速建议
        comments: false,  // 注释中不显示建议
        strings: true,    // 字符串中显示建议
    },
    suggestOnTriggerCharacters: true,  // 输入触发字符时显示建议
    acceptSuggestionOnEnter: 'on',     // 按 Enter 接受建议
    tabCompletion: 'on',                // 启用 Tab 补全
    wordBasedSuggestions: true,         // 基于单词的建议
    snippetSuggestions: 'top',          // 代码片段建议显示在顶部
    suggest: {
        showMethods: true,               // 显示方法建议
        showFunctions: true,             // 显示函数建议
        showConstructors: true,          // 显示构造函数建议
        showFields: true,                // 显示字段建议
        showVariables: true,             // 显示变量建议
        showClasses: true,               // 显示类建议
        showStructs: true,               // 显示结构建议
        showInterfaces: true,            // 显示接口建议
        showModules: true,               // 显示模块建议
        showProperties: true,            // 显示属性建议
        showEvents: true,                // 显示事件建议
        showOperators: true,             // 显示操作符建议
        showUnits: true,                 // 显示单位建议
        showValues: true,                // 显示值建议
        showConstants: true,             // 显示常量建议
        showEnums: true,                 // 显示枚举建议
        showEnumMembers: true,           // 显示枚举成员建议
        showKeywords: true,              // 显示关键字建议
        showWords: true,                 // 显示单词建议
        showColors: true,                // 显示颜色建议
        showFiles: true,                 // 显示文件建议
        showReferences: true,            // 显示引用建议
        showFolders: true,               // 显示文件夹建议
        showTypeParameters: true,        // 显示类型参数建议
        showSnippets: true,              // 显示代码片段建议
    },
    // 参数提示
    parameterHints: {
        enabled: true,                   // 启用参数提示
        cycle: true,                     // 循环显示参数提示
    },
}));

// 编辑器挂载完成
const handleEditorMount = (editor) => {
    editorInstance.value = editor;
    console.log('代码编辑器已挂载');
};

// 保存代码
const handleSave = () => {
    emit('update:modelValue', codeContent.value);
    emit('save', codeContent.value);
    Message.success('代码已保存');
    handleCancel();
};

// 格式化代码
const handleFormat = () => {
    if (editorInstance.value) {
        editorInstance.value.getAction('editor.action.formatDocument').run();
        Message.success('代码已格式化');
    }
};

// 取消
const handleCancel = () => {
    emit('update:visible', false);
};
</script>

<style scoped lang="less">
.code-editor-modal {
    display: flex;
    flex-direction: column;
    height: 100%;
    
    .toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        margin-bottom: 12px;
        border-bottom: 1px solid var(--color-border-2);
        
        .theme-label {
            font-size: 14px;
            color: var(--color-text-2);
        }
    }
    
    .editor-container {
        flex: 1;
        border: 1px solid var(--color-border-2);
        border-radius: 4px;
        overflow: hidden;
    }
}
</style>
