<template>
    <div class="code-preview-wrapper">
        <!-- 只读代码预览编辑器 -->
        <CodeEditor
            :value="modelValue"
            language="javascript"
            :theme="currentTheme"
            :height="height"
            :options="editorOptions"
            @editorDidMount="handleEditorMount"
        />
        
        <!-- 编辑按钮 - 点击后跳转到编辑页面 -->
        <div class="preview-overlay" v-if="showEditButton">
            <a-button type="primary" @click="handleEdit">
                <template #icon>
                    <icon-edit />
                </template>
                打开编辑器
            </a-button>
        </div>
    </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue';
import { CodeEditor } from 'monaco-editor-vue3';
import { IconEdit } from '@arco-design/web-vue/es/icon';
import { getEditorTheme, onThemeChange } from '@/utils/editorTheme';

// 定义 props
const props = defineProps({
    // 代码内容
    modelValue: {
        type: String,
        default: '',
    },
    // 编辑器高度
    height: {
        type: [String, Number],
        default: '300px',
    },
    // 编辑器宽度
    width: {
        type: [String, Number],
        default: '100%',
    },
    // 主题 (如果不传,则使用 localStorage 中保存的主题)
    theme: {
        type: String,
        default: '',
    },
    // 是否显示编辑按钮
    showEditButton: {
        type: Boolean,
        default: true,
    },
});

// 定义 emits
const emit = defineEmits(['edit']);

// 当前使用的主题 (优先使用 props.theme,否则使用 localStorage 中的主题)
const currentTheme = ref(props.theme || getEditorTheme());

// 监听 props.theme 的变化
watch(
    () => props.theme,
    (newTheme) => {
        currentTheme.value = newTheme || getEditorTheme();
    }
);

// 主题变化监听器的取消函数
let unsubscribeThemeChange = null;

// 组件挂载时注册主题变化监听器
onMounted(() => {
    // 如果没有传入 theme prop,则监听全局主题变化
    if (!props.theme) {
        unsubscribeThemeChange = onThemeChange((newTheme) => {
            currentTheme.value = newTheme;
        });
    }
});

// 组件卸载时取消监听
onUnmounted(() => {
    if (unsubscribeThemeChange) {
        unsubscribeThemeChange();
    }
});

// 编辑器配置 - 只读模式
const editorOptions = computed(() => ({
    readOnly: true, // 只读模式
    fontSize: 14,
    minimap: {
        enabled: false, // 禁用小地图
    },
    automaticLayout: true, // 自动布局
    scrollBeyondLastLine: false, // 禁止滚动到最后一行之后
    lineNumbers: 'on', // 显示行号
    glyphMargin: false, // 不显示字形边距
    folding: true, // 允许代码折叠
    lineDecorationsWidth: 10,
    lineNumbersMinChars: 3,
    renderLineHighlight: 'line', // 高亮当前行
    contextmenu: false, // 禁用右键菜单
    selectOnLineNumbers: true,
    roundedSelection: false,
    cursorStyle: 'line',
    wordWrap: 'on', // 自动换行
}));

// 编辑器挂载完成
const handleEditorMount = (editor) => {
    // 可以在这里做一些初始化操作
    console.log('代码预览编辑器已挂载');
};

// 处理编辑按钮点击
const handleEdit = () => {
    emit('edit');
};
</script>

<style scoped lang="less">
.code-preview-wrapper {
    position: relative;
    border: 1px solid var(--color-border-2);
    border-radius: 4px;
    overflow: hidden;
    width: v-bind(width);
    
    .preview-overlay {
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 10;
        opacity: 0.9;
        transition: opacity 0.3s;
        
        &:hover {
            opacity: 1;
        }
    }
}
</style>
