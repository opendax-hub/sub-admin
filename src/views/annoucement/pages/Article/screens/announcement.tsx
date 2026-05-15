/* eslint-disable eqeqeq */
import React, { useCallback, useEffect, useState } from 'react';
import { Tabs } from 'antd';
import CreateEditiorTab from '../containers/CreateEditiorTab';
import CreateTemplateTab from '../containers/CreateTemplateTab';

const { TabPane } = Tabs;

export default function ArticleCreate() {
  return (
    <Tabs defaultActiveKey='1'>
      <TabPane tab='Template' key='1'>
        <CreateTemplateTab />
      </TabPane>
      <TabPane tab='Editor' key='2'>
        <CreateEditiorTab />
      </TabPane>
    </Tabs>
  );
}
