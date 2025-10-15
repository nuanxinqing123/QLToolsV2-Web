<template>
    <div class="container">
        <Create
            v-model:visible="visible"
            :pop-data="popData"
            @updateData="updateData"
        ></Create>
        <BindPanel
            v-model:visible="bindVisible"
            :pop-data="popBindData"
            @updateData="updateData"
        ></BindPanel>
        <BindPlugin
            v-model:visible="bindPluginVisible"
            :pop-data="popBindPluginData"
            @updateData="updateData"
        ></BindPlugin>
        <Breadcrumb :items="['变量', '查询变量']" />
        <a-card class="general-card" title="列表">
            <a-row v-if="false">
                <a-col :flex="1">
                    <a-form
                        :model="formModel"
                        :label-col-props="{ span: 6 }"
                        :wrapper-col-props="{ span: 18 }"
                        label-align="left"
                    >
                        <a-row :gutter="16">
                            <a-col :span="8">
                                <a-form-item field="number" label="集合编号">
                                    <a-input
                                        v-model="formModel.number"
                                        placeholder="请输入集合编号"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="name" label="集合名称">
                                    <a-input
                                        v-model="formModel.name"
                                        placeholder="请输入集合名称"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item
                                    field="contentType"
                                    label="内容体裁"
                                >
                                    <a-select
                                        v-model="formModel.contentType"
                                        :options="contentTypeOptions"
                                        placeholder="全部"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item
                                    field="filterType"
                                    label="筛选方式"
                                >
                                    <a-select
                                        v-model="formModel.filterType"
                                        :options="filterTypeOptions"
                                        placeholder="全部"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item
                                    field="createdTime"
                                    label="创建时间"
                                >
                                    <a-range-picker
                                        v-model="formModel.createdTime"
                                        style="width: 100%"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="status" label="状态">
                                    <a-select
                                        v-model="formModel.status"
                                        :options="statusOptions"
                                        placeholder="全部"
                                    />
                                </a-form-item>
                            </a-col>
                        </a-row>
                    </a-form>
                </a-col>
                <a-divider style="height: 84px" direction="vertical" />
                <a-col :flex="'86px'" style="text-align: right">
                    <a-space direction="vertical" :size="18">
                        <a-button type="primary" @click="search">
                            <template #icon>
                                <icon-search />
                            </template>
                            查询
                        </a-button>
                        <a-button @click="reset">
                            <template #icon>
                                <icon-refresh />
                            </template>
                            重置
                        </a-button>
                    </a-space>
                </a-col>
            </a-row>
            <a-divider style="margin-top: 0" />
            <a-row style="margin-bottom: 16px">
                <a-col :span="16">
                    <a-space>
                        <a-button type="primary" @click="openPop">
                            新建变量
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-popconfirm content="是否确认删除?" @ok="batchDelete">
                            <a-button
                                type="primary"
                                status="danger"
                                :disabled="selectedKeys.length === 0"
                                style="margin-left: 8px"
                            >
                                批量删除
                            </a-button>
                        </a-popconfirm>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            status="success"
                            :disabled="selectedKeys.length === 0"
                            style="margin-left: 8px"
                            @click="batchEnable"
                        >
                            批量启用
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            :disabled="selectedKeys.length === 0"
                            style="margin-left: 8px"
                            @click="batchDisable"
                        >
                            批量禁用
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            style="margin-left: 8px"
                            @click="refreshVariableCache"
                        >
                            刷新缓存
                        </a-button>
                    </a-space>
                </a-col>
            </a-row>
            <a-table
                v-model:selectedKeys="selectedKeys"
                row-key="id"
                :loading="loading"
                :pagination="pagination"
                :data="renderData"
                :bordered="false"
                :row-selection="rowSelection"
                @pageChange="onPageChange"
                @pageSizeChange="onPageSizeChange"
            >
                <template #columns>
                    <a-table-column title="ID" data-index="id" />
                    <a-table-column title="名称" data-index="name" />
                    <a-table-column title="备注" data-index="remarks" />
                    <a-table-column title="负载数量" data-index="quantity" />
                    <a-table-column title="模式" data-index="mode">
                        <template #cell="{ record }">
                            {{ record.mode === 1 ? "新建" : "更新" }}
                        </template>
                    </a-table-column>
                    <a-table-column title="创建时间" data-index="CreatedAt" />
                    <a-table-column title="是否启用Key" data-index="enable_key">
                        <template #cell="{ record }">
                            <a-tag color="#168cff" v-if="record.enable_key"
                                >已启用</a-tag
                            >
                            <a-tag color="#f53f3f" v-else>已禁用</a-tag>
                        </template>
                    </a-table-column>
                    <a-table-column title="是否启用" data-index="is_enable">
                        <template #cell="{ record }">
                            <a-switch
                                :model-value="record.is_enable"
                                @change="(value: string | number | boolean) => handleToggleStatus(record, value)"
                            />
                        </template>
                    </a-table-column>
                    <a-table-column title="是否启用提示" data-index="is_prompt">
                        <template #cell="{ record }">
                            <a-tag color="#168cff" v-if="record.is_prompt"
                                >已启用</a-tag
                            >
                            <a-tag color="#f53f3f" v-else>已禁用</a-tag>
                        </template>
                    </a-table-column>

                    <a-table-column title="操作" data-index="operations">
                        <template #cell="{ record }">
                            <a-button
                                type="text"
                                size="small"
                                @click="goEdit(record)"
                            >
                                编辑
                            </a-button>
                            <a-button
                                type="text"
                                size="small"
                                style="margin-left: 8px"
                                @click="openBindPop(record)"
                            >
                                绑定面板
                            </a-button>
                            <a-button
                                type="text"
                                size="small"
                                style="margin-left: 8px"
                                @click="openBindPluginPop(record)"
                            >
                                绑定插件
                            </a-button>
                            <!-- 删除 -->

                            <a-popconfirm
                                content="是否确认删除?"
                                @ok="goDelete(record)"
                            >
                                <a-button
                                    status="danger"
                                    type="text"
                                    size="small"
                                    style="margin-left: 8px"
                                >
                                    删除
                                </a-button>
                            </a-popconfirm>
                        </template>
                    </a-table-column>
                </template>
            </a-table>
        </a-card>
    </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, reactive } from "vue";
import useLoading from "@/hooks/loading";
import {
    getEnvList,
    deleteEnv,
    toggleEnvStatus,
    type EnvInfo,
    type EnvListParams,
} from "@/api/variable";
import { Options } from "@/types/global";
import pictureIcon from "@/assets/icons/picture.svg?url";
import horizontalVideoIcon from "@/assets/icons/video-horizontal.svg?url";
import verticalVideoIcon from "@/assets/icons/video-vertical.svg?url";
import { Message } from "@arco-design/web-vue";
import Create from "./components/Create.vue";
import BindPanel from "./components/BindPanel.vue";
import BindPlugin from "./components/BindPlugin.vue";
import { dateToDateStr } from "@/utils/common";

const generateFormModel = () => {
    return {
        number: "",
        name: "",
        contentType: "",
        filterType: "",
        createdTime: [],
        status: "",
    };
};
export default defineComponent({
    components: {
        Create,
        BindPanel,
        BindPlugin,
    },
    setup() {
        const { loading, setLoading } = useLoading(true);
        const renderData = ref<EnvInfo[]>([]);
        const formModel = ref(generateFormModel());
        const basePagination: any = {
            pageSize: 20,
            current: 1,
            total: 0,
            showPageSize: true,
            showTotal: true,
        };
        const pagination = reactive({
            ...basePagination,
        });

        const contentTypeOptions = computed<Options[]>(() => [
            {
                label: "图文",
                value: "img",
            },
            {
                label: "横版短视频",
                value: "horizontalVideo",
            },
            {
                label: "竖版小视频",
                value: "verticalVideo",
            },
        ]);
        const filterTypeOptions = computed<Options[]>(() => [
            {
                label: "人工筛选",
                value: "artificial",
            },
            {
                label: "规则筛选",
                value: "rules",
            },
        ]);
        const statusOptions = computed<Options[]>(() => [
            {
                label: "已上线",
                value: "online",
            },
            {
                label: "已下线",
                value: "offline",
            },
        ]);
        const fetchData = async (
            params: any = {
                current: pagination.current,
                pageSize: pagination.pageSize,
            }
        ) => {
            setLoading(true);
            try {
                const { data } = await getEnvList({
                    page: params.page || params.current,
                    page_size: params.pageSize || params.pageSize,
                });
                // API 返回的数据已经是小写字段，直接使用并格式化时间
                renderData.value = data.list.map((item: any) => {
                    return {
                        ...item,
                        CreatedAt: dateToDateStr(item.created_at),
                    };
                });
                pagination.total = data.total;
            } catch (err) {
                // you can report use errorHandler or other
            } finally {
                setLoading(false);
            }
        };

        const search = () => {
            fetchData({
                ...basePagination,
                ...formModel.value,
            } as unknown as EnvListParams);
        };
        const onPageChange = (current: number) => {
            pagination.current = current;
            fetchData({ ...pagination });
        };
        const onPageSizeChange = (pageSize: number) => {
            pagination.current = 1;
            pagination.pageSize = pageSize;
            fetchData({ ...pagination });
        };

        fetchData();
        const reset = () => {
            formModel.value = generateFormModel();
        };
        const updateData = () => {
            fetchData();
        };

        const visible = ref(false);
        const popData = ref({});
        const goEdit = (data: any) => {
            popData.value = data;
            visible.value = true;
        };
        const openPop = () => {
            popData.value = {};
            visible.value = true;
        };

        const selectedKeys = ref([]);

        const rowSelection = reactive({
            type: "checkbox",
            showCheckedAll: true,
            onlyCurrent: false,
        });
        // 删除
        const goDelete = async (data: any) => {
            try {
                await deleteEnv(data.id);
                updateData();
                Message.success("删除成功");
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量删除
        const batchDelete = async () => {
            try {
                // 批量删除需要逐个调用
                for (const id of selectedKeys.value) {
                    await deleteEnv(id);
                }
                updateData();
                Message.success("批量删除成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量启用
        const batchEnable = async () => {
            try {
                // 批量启用需要逐个调用
                for (const id of selectedKeys.value) {
                    await toggleEnvStatus({ id, is_enable: true });
                }
                updateData();
                Message.success("批量启用成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量禁用
        const batchDisable = async () => {
            try {
                // 批量禁用需要逐个调用
                for (const id of selectedKeys.value) {
                    await toggleEnvStatus({ id, is_enable: false });
                }
                updateData();
                Message.success("批量禁用成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        const bindVisible = ref(false);
        const popBindData = ref({});
        const openBindPop = (item: any) => {
            popBindData.value = item;
            bindVisible.value = true;
        };

        // 绑定插件弹窗相关
        const bindPluginVisible = ref(false);
        const popBindPluginData = ref({});
        const openBindPluginPop = (item: any) => {
            popBindPluginData.value = item;
            bindPluginVisible.value = true;
        };

        // 刷新缓存功能已移除，如需要请使用新的API
        const refreshVariableCache = async () => {
            Message.info("刷新缓存功能已移除");
        };

        // 切换环境变量启用状态
        const handleToggleStatus = async (record: any, value: string | number | boolean) => {
            try {
                // 将 value 转换为 boolean 类型
                const isEnable = Boolean(value);
                await toggleEnvStatus({ id: record.id, is_enable: isEnable });
                // 更新本地数据
                record.is_enable = isEnable;
                Message.success(isEnable ? "启用成功" : "禁用成功");
            } catch (err) {
                // 如果失败，刷新数据以恢复原状态
                updateData();
            }
        };

        return {
            handleToggleStatus,
            refreshVariableCache,
            openBindPop,
            popBindData,
            bindVisible,
            bindPluginVisible,
            popBindPluginData,
            openBindPluginPop,
            onPageSizeChange,
            batchEnable,
            batchDisable,
            batchDelete,
            goDelete,
            selectedKeys,
            rowSelection,
            openPop,
            popData,
            goEdit,
            updateData,
            visible,
            loading,
            search,
            onPageChange,
            renderData,
            pagination,
            formModel,
            reset,
            contentTypeOptions,
            filterTypeOptions,
            statusOptions,
            pictureIcon,
            horizontalVideoIcon,
            verticalVideoIcon,
        };
    },
});
</script>

<style scoped lang="less">
:deep(.arco-avatar) {
    vertical-align: text-bottom;
    background-color: unset;
    cursor: default;
    user-select: none;

    .arco-avatar-image {
        overflow: revert;
    }
}

:deep(.arco-table-th) {
    &:last-child {
        .arco-table-th-item-title {
            margin-left: 16px;
        }
    }
}
</style>
