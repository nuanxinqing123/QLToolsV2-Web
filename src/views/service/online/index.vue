<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-26 18:18:19
-->
<template>
    <div class="container">
        <add
            v-model:visible="popData.add.visible"
            :pop-data="popData.add.data"
            @updateData="updateData"
        >
        </add>
        <a-card class="general-card" title="列表">
            <a-row>
                <a-col :flex="1">
                    <a-form
                        :model="formModel"
                        :label-col-props="{ span: 6 }"
                        :wrapper-col-props="{ span: 18 }"
                        label-align="left"
                    >
                        <a-row :gutter="16">
                            <!-- <a-col :span="8">
                                <a-form-item field="coupon_id" label="优惠券ID">
                                    <a-input
                                        v-model="formModel.coupon_id"
                                        placeholder="请输入ID"
                                    />
                                </a-form-item>
                            </a-col> -->
                            <a-col :span="8" style="text-align: left">
                                <!-- <a-button
                                    @click="search"
                                    style="margin-right: 15px"
                                    type="primary"
                                >
                                    <template #icon>
                                        <icon-search />
                                    </template>
                                    查询
                                </a-button>
                                <a-button @click="updateData">
                                    <template #icon>
                                        <icon-refresh />
                                    </template>
                                    重置
                                </a-button> -->
                                <a-button
                                    @click="addService"
                                    style="
                                        margin-left: 15px;
                                        margin-bottom: 15px;
                                    "
                                >
                                    <template #icon> <icon-plus /> </template>
                                    提交服务
                                </a-button>
                            </a-col>
                        </a-row>
                    </a-form>
                </a-col>
            </a-row>
            <a-divider style="margin-top: 0" />

            <a-table
                row-key="id"
                :loading="loading"
                :pagination="pagination"
                :data="renderData"
                :bordered="false"
                :row-selection="null"
                @pageChange="onPageChange"
                @pageSizeChange="onPageSizeChange"
            >
                <template #columns>
                    <a-table-column title="ID" data-index="ID" />
                    <a-table-column title="名称" data-index="name" />
                    <a-table-column title="备注" data-index="remarks" />
                    <a-table-column
                        title="提示内容"
                        data-index="prompt_content"
                    />
                    <a-table-column
                        title="提示等级"
                        data-index="prompt_level"
                    />
                    <a-table-column
                        title="剩余可提交数量"
                        data-index="remainder"
                    />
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
                            <a-tag color="#168cff" v-if="record.is_enable"
                                >已启用</a-tag
                            >
                            <a-tag color="#f53f3f" v-else>已禁用</a-tag>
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

                    <a-table-column
                        title="操作"
                        data-index="operations"
                        v-if="false"
                    >
                        <template #cell="{ record }">
                            <a-button
                                type="text"
                                size="small"
                                @click="goEdit(record)"
                            >
                                编辑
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

<script setup>
import { defineComponent, ref, reactive } from 'vue';
import useLoading from '@/hooks/loading';
import { Message } from '@arco-design/web-vue';
import { getOnlineServices } from '@/api/service';
import Add from './components/add.vue';

// 大师id
const generateFormModel = () => {
    return {};
};
const { loading, setLoading } = useLoading(true);
const renderData = ref([]);
const formModel = ref(generateFormModel());
const basePagination = {
    pageSize: 10,
    current: 1,
    total: 0,
    showPageSize: true,
    showTotal: true,
};
const pagination = reactive({
    ...basePagination,
});

const fetchData = async (
    params = {
        current: pagination.current,
        pageSize: pagination.pageSize,
    }
) => {
    setLoading(true);
    try {
        const { data } = await getOnlineServices({
            page: params.current,
            size: params.pageSize,
            ...formModel.value,
        });
        renderData.value = data.list.map((item) => {
            return {
                ...item,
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
    });
};
const onPageChange = (current) => {
    pagination.current = current;
    fetchData({ ...pagination });
};
const onPageSizeChange = (pageSize) => {
    pagination.current = 1;
    pagination.pageSize = pageSize;
    fetchData({ ...pagination });
};
fetchData();
const reset = () => {
    formModel.value = generateFormModel();
};

const updateData = () => {
    reset();
    fetchData();
};
const popData = reactive({
    add: {
        visible: false,
        data: {},
    },
});
const addService = () => {
    popData.add.data = {};
    popData.add.visible = true;
};

const goDetail = (data, key) => {
    popData[key].data = {
        ...data,
        isEdit: true,
    };
    popData[key].visible = true;
};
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
