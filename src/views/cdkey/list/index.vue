<template>
    <div class="container">
        <Create
            v-model:visible="visible"
            :pop-data="popData"
            @updateData="updateData"
        ></Create>
        <BatchCreate
            v-model:visible="batchVisible"
            @updateData="updateData"
        ></BatchCreate>
        <Cdkey v-model:visible="cdkeyVisible" :list-data="cdkeyData"></Cdkey>
        <Breadcrumb :items="['卡密', '查询卡密']" />
        <a-card class="general-card" title="列表">
            <a-divider style="margin-top: 0" />
            <a-row style="margin-bottom: 16px">
                <a-col :span="16">
                    <a-space>
                        <a-button type="primary" @click="openPop">
                            新建卡密
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            style="margin-left: 8px"
                            @click="batchVisible = true"
                        >
                            批量新建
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
                    <a-table-column title="卡密值" data-index="key" />
                    <a-table-column title="使用次数" data-index="count" />
                    <a-table-column title="创建时间" data-index="created_at" />
                    <a-table-column title="是否启用" data-index="is_enable">
                        <template #cell="{ record }">
                            <a-switch
                                :model-value="record.is_enable"
                                @change="(value: boolean) => handleToggleStatus(record, value)"
                            />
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
import { defineComponent, ref, reactive } from "vue";
import useLoading from "@/hooks/loading";
import {
    getCDKList,
    deleteCDK,
    toggleCDKStatus,
    type CDKInfo,
    type CDKListParams,
} from "@/api/cdkey";
import { Message } from "@arco-design/web-vue";
import Create from "./components/Create.vue";
import BatchCreate from "./components/BatchCreate.vue";
import Cdkey from "./components/Cdkey.vue";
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
        Cdkey,
        BatchCreate,
    },
    setup() {
        const { loading, setLoading } = useLoading(true);
        const renderData = ref<CDKInfo[]>([]);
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

        // 获取CDK列表数据
        const fetchData = async (
            params: any = {
                current: pagination.current,
                pageSize: pagination.pageSize,
            }
        ) => {
            setLoading(true);
            try {
                const res = await getCDKList({
                    page: params.current,
                    page_size: params.pageSize,
                });
                // 直接使用API返回的数据，格式化创建时间
                renderData.value = res.data.list.map((item: CDKInfo) => {
                    return {
                        ...item,
                        created_at: dateToDateStr(item.created_at),
                    };
                });
                pagination.total = res.data.total;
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
            } as unknown as CDKListParams);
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
        const batchVisible = ref(false);
        const cdkeyVisible = ref(false);
        const cdkeyData = ref([]);
        // 更新数据，如果有批量生成的CDK数据则显示弹窗
        const updateData = (data?: any) => {
            fetchData();
            // 批量生成CDK后，显示生成的卡密列表
            if (data && data.keys && data.keys.length) {
                cdkeyData.value = data.keys;
                cdkeyVisible.value = true;
            }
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
        // 删除单个卡密
        const goDelete = async (data: any) => {
            try {
                await deleteCDK(data.id);
                // 从表格中直接删除这条记录
                const index = renderData.value.findIndex(item => item.id === data.id);
                if (index !== -1) {
                    renderData.value.splice(index, 1);
                    // 更新总数
                    pagination.total -= 1;
                }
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
                    await deleteCDK(id);
                }
                // 批量删除后重新请求整个列表数据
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
                    await toggleCDKStatus({ id, is_enable: true });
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
                    await toggleCDKStatus({ id, is_enable: false });
                }
                updateData();
                Message.success("批量禁用成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 切换单个卡密的启用状态
        const handleToggleStatus = async (record: CDKInfo, value: string | number | boolean) => {
            // 将value转换为boolean类型
            const isEnable = Boolean(value);
            try {
                await toggleCDKStatus({ id: record.id, is_enable: isEnable });
                Message.success(isEnable ? "启用成功" : "禁用成功");
                // 更新本地数据，避免重新请求列表
                record.is_enable = isEnable;
            } catch (err) {
                // 如果失败，恢复原状态
                record.is_enable = !isEnable;
                Message.error("操作失败");
            }
        };

        return {
            onPageSizeChange,
            cdkeyData,
            cdkeyVisible,
            batchVisible,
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
            handleToggleStatus,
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
