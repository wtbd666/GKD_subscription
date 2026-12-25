import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

// 从 dist/README.md 和 dist/gkd.version.json5 中解析出统计数字与版本号
const parseDistInfo = async () => {
  const distReadme = await fs.readFile(
    path.join(root, 'dist/README.md'),
    'utf-8',
  );
  const versionFile = await fs.readFile(
    path.join(root, 'dist/gkd.version.json5'),
    'utf-8',
  );

  const appSizeMatch = distReadme.match(/\|应用\|(\d+)\|/);
  const groupSizeMatch = distReadme.match(/\|应用规则\|(\d+)\|/);
  const globalGroupSizeMatch = distReadme.match(/\|全局规则\|(\d+)\|/);
  const versionMatch = versionFile.match(/version:\s*(\d+)/);

  return {
    APP_SIZE: appSizeMatch ? appSizeMatch[1] : '',
    GROUP_SIZE: groupSizeMatch ? groupSizeMatch[1] : '',
    GLOBALGROUP_SIZE: globalGroupSizeMatch ? globalGroupSizeMatch[1] : '',
    VERSION: versionMatch ? versionMatch[1] : '',
  };
};

// 用 Template.md 填充统计数字后写入根目录 README.md
export const updateReadMeMd = async () => {
  const { APP_SIZE, GROUP_SIZE, GLOBALGROUP_SIZE, VERSION } =
    await parseDistInfo();

  const templatePath = path.join(root, 'Template.md');
  const readmePath = path.join(root, 'README.md');
  const template = await fs.readFile(templatePath, 'utf-8');

  const content = template
    .replaceAll('{{APP_SIZE}}', APP_SIZE)
    .replaceAll('{{GROUP_SIZE}}', GROUP_SIZE)
    .replaceAll('{{GLOBALGROUP_SIZE}}', GLOBALGROUP_SIZE)
    .replaceAll('{{VERSION}}', VERSION);

  await fs.writeFile(readmePath, content);
};
