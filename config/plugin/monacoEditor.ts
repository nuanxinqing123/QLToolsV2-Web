/**
 * Monaco Editor Vite 插件配置
 * 用于在 Vite 项目中集成 Monaco Editor
 */
import monacoEditorPlugin from 'vite-plugin-monaco-editor';

export default function configMonacoEditorPlugin() {
    return monacoEditorPlugin({
        // 指定需要加载的语言 worker
        languageWorkers: [
            'editorWorkerService', // 基础编辑器服务
            'typescript',          // TypeScript/JavaScript 支持
            'json',               // JSON 支持
        ],
        // 自定义 worker 配置
        customWorkers: [
            {
                label: 'javascript',
                entry: 'monaco-editor/esm/vs/language/typescript/ts.worker',
            },
        ],
    });
}
