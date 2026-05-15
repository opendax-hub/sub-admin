import React, { useState } from 'react';
import { Tabs, message } from 'antd';
import ProjectTabs from './components/ProjectTabs';
import { useGetPreSaleProjects } from '@/hooks/pre-sale/useSaleListFetch';

const { TabPane } = Tabs;

const PresaleBotConfigManager = () => {
  const { data: projects = [], isFetching, isError } = useGetPreSaleProjects();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null
  );

  const handleTabChange = (projectId: string) => {
    setSelectedProjectId(Number(projectId));
  };

  if (isFetching) return <p>Loading projects...</p>;
  if (isError) return <p>Error fetching projects.</p>;

  return (
    <Tabs onChange={handleTabChange} type='card'>
      {projects.map((project) => (
        <TabPane
          active={project.projectId === selectedProjectId}
          tab={project.projectName}
          key={project.projectId}
        >
          <ProjectTabs projectId={project.projectId} />
        </TabPane>
      ))}
    </Tabs>
  );
};

export default PresaleBotConfigManager;
