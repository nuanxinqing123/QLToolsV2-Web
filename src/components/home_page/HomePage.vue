<template>
  <div id="BodyCon">
    <div class="box" style="margin-top: 35px;">
      <div>
        <p style="padding-bottom: 10px">数据提交 &ensp;&ensp; {{ keyInfo }}</p>
        <hr>
        <div id="envSelect">
          <div style="width: 100%">
            <div style="margin-top: 8px">
              数据名：
              <a-select :style="{width:'320px'}" placeholder="Please select ..."
                        :loading="selectLoading" @change="changeSelect">
                <a-option v-for="(item, index) in initialData" :key="item.name" :value="index">
                  {{ item.remarks ? item.remarks : item.name }}
                </a-option>
              </a-select>
            </div><br>
            <div style="margin-top: 8px; font-size: 16px">
              剩余位置：<span id="num">{{ remainder }}</span>
            </div>
          </div>
        </div>
        <div id="tips" v-show="tips.is_show">
          <a-alert :type="tips.show_level" closable>
            <template #title>
              {{ tips.show_title }}
            </template>
            <div class="notice" id="notice"></div>
          </a-alert>
        </div>
        <div class="envInput">
        <a-form :model="addData">
          <div>
            <a-textarea type="text" placeholder="数据值" :disabled="nextDisabled"
              v-model="addData.value" auto-size allow-clear/>
            </div>
            <span v-show="isKey">
              <br>
              <a-input type="text" placeholder="卡密" :disabled="nextDisabled"
                v-model="addData.key" />
            </span>
            <div>
              <br>
              <a-input type="text" placeholder="备注（可空）" :disabled="nextDisabled"
                v-model="addData.remark" />
            </div>
            <div style="text-align: center; padding-top: 20px;">
              <a-button type="primary" style="width: 200px;" :disabled="nextDisabled || !addData.value.trim()" @click="handleSubmit">提&ensp;&ensp;交</a-button>
            </div>
        </a-form>
      </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { getOnlineServices, submitVariable, checkCDK } from '@/api/service';
import { Message } from '@arco-design/web-vue';

// 定义接口类型
interface ServiceItem {
  id: number;
  name: string;
  remarks?: string;
  available_slots: number;
  quantity: number;
  cdk_limit: number;
  enable_key: boolean;
  is_prompt: boolean;
  prompt_content: string;
  prompt_level: string;
}

interface TipsInfo {
  is_show: boolean;
  level: string;
  show_level: 'success' | 'warning' | 'error';
  show_title: string;
  content: string;
}

interface AddDataForm {
  name: number;
  value: string;
  remark: string;
  key: string;
}

// 响应式数据
const selectLoading = ref<boolean>(true);
const nextDisabled = ref<boolean>(true);
const initialData = ref<ServiceItem[]>([]);
const remainder = ref<number>(0);
const isKey = ref<boolean>(false);
const keyInfo = ref<string>('');

const tips = reactive<TipsInfo>({
  is_show: false,
  level: 'info',
  show_level: 'success',
  show_title: 'Tips',
  content: ''
});

const addData = reactive<AddDataForm>({
  name: 0,
  value: '',
  remark: '',
  key: ''
});

// 获取初始数据
const getInitialData = async (): Promise<void> => {
  try {
    const { data } = await getOnlineServices();
    initialData.value = data.list || [];
  } catch (error) {
    Message.error('获取服务列表失败');
  }
  
  // 从缓存中获取 KEY
  const storedKey = localStorage.getItem('cd-key');
  if (storedKey) {
    addData.key = storedKey;
  }

  selectLoading.value = false;
  nextDisabled.value = false;
};

// 选项变更处理
const changeSelect = (sn: number): void => {
  const selectedItem = initialData.value[sn];
  addData.name = sn; // 使用索引作为数据标识
  remainder.value = selectedItem.available_slots || 0;
  tips.is_show = selectedItem.is_prompt;
  tips.level = selectedItem.prompt_level;
  tips.content = selectedItem.prompt_content;
  isKey.value = selectedItem.enable_key;

  // 设置展示 Tips Level
  if (tips.level === 'info') {
    tips.show_level = 'success';
    tips.show_title = 'Tips';
  } else if (tips.level === 'warn') {
    tips.show_level = 'warning';
    tips.show_title = 'Warning';
  } else {
    tips.show_level = 'error';
    tips.show_title = 'Error';
  }

  const noticeElement = document.getElementById('notice');
  if (noticeElement) {
    noticeElement.innerHTML = tips.content;
  }
};

// 提交数据
const handleSubmit = async (): Promise<void> => {
  nextDisabled.value = true;
  try {
    const selectedItem = initialData.value[addData.name];
    const submitData = {
      env_id: selectedItem?.id || addData.name,
      value: addData.value,
      key: addData.key,
      remarks: addData.remark
    };
    
    const { data } = await submitVariable(submitData);
    
    // 判断返回结果
    if (data.success === true) {
      Message.success(data.message || '提交成功');
      
      // 保存卡密到本地存储
      if (addData.key) {
        localStorage.setItem('cd-key', addData.key);
      }
      
      setTimeout(() => {
        // 清空数据值字段
        addData.value = '';
      }, 1000);
    } else {
      Message.warning(data.message || '提交失败');
    }
  } catch (error: any) {
    Message.warning(error.message || '提交失败');
  }
  nextDisabled.value = false;
};

// 获取卡密信息
const getKeyInfo = async (): Promise<void> => {
  const key = localStorage.getItem('cd-key');
  if (key && key !== '') {
    try {
      // KEY 存在，获取 KEY 信息
      const { data } = await checkCDK({ key });
      if (data.valid) {
        keyInfo.value = `卡密剩余次数:${data.remaining_uses}`;
      } else {
        Message.warning(data.message || '卡密无效');
      }
    } catch (error: any) {
      Message.warning(error.message || '卡密检查失败');
    }
  }
};

// 组件挂载时执行
onMounted(() => {
  getInitialData();
  getKeyInfo();
});
</script>

<style scoped>
	.box {
		margin: 0 auto;
		width: 61.8%;
		padding: 30px;
		background: rgba(250, 249, 249, .8);
		box-sizing: border-box;
		box-shadow: 0 15px 25px rgb(60 64 67 / 25%);
		border-radius: 15px;
	}

	@media screen and (max-width:912px) {
		.box {
			width: 80%;
		}
	}

	@media screen and (max-width:540px) {
		.box {
			width: 500px;
		}
	}

	@media screen and (max-width:420px) {
		.box {
			width: 360px;
		}
	}

	@media screen and (max-width:375px) {
		.box {
			width: 330px;
		}
	}

	@media screen and (max-width:280px) {
		.box {
			width: 255px;
		}
	}

	.envInput {
		width: 70%;
		text-align: center;
		margin: 20px auto 0;
	}

  #tips {
    width: 90%;
    text-align: center;
    margin: 20px auto 0;
  }

	#envSelect {
		text-align: center;
		margin: 20px auto 0;
	}
</style>
