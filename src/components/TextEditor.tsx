import FroalaEditor from 'react-froala-wysiwyg';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import { useState } from 'react';
import { Button } from './ui';

import toast from 'react-hot-toast';
import type { Task } from '../types';

import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { setTasks } from '../store/Slices/Board.slice';

type TextEditorProps = {
    task: Task
}

export default function TextEditor({ task }: TextEditorProps) {
    const dispatch = useDispatch();
    const { tasks } = useSelector((state: RootState) => state.board);


    const [model, setModel] = useState<string>(task.description || '');
    const initDescription = task.description || '';

    const config = {
        placeholderText: 'Edit Your Content Here!',
        charCounterCount: true,
        fileUpload: true,
        fileAllowedTypes: ['*'],
        fileMaxSize: 20 * 1024 * 1024,
        toolbarButtons: ['bold', 'italic', 'underline', 'insertLink', 'attachFile', 'undo', 'redo'],
        events: {
            'file.beforeUpload': (files: any) => {
                console.log('File selected:', files);
                // Ngăn Froala gọi API thật
                return false;
            }
        },

        pluginEnabled: ['file', 'link', 'image']
    };
    const handleSave = () => {
        if (model) {
            const newTasks = tasks.map(t => t.id === task.id ? { ...t, description: model } : t);
            dispatch(setTasks(newTasks));

            toast.success('Description updated successfully!');
        }
    };

    const handleCancel = () => {
        setModel(initDescription);
    };

    return (
        <div className="space-y-4">
            <FroalaEditor
                tag='textarea'
                config={config}
                model={model}
                onModelChange={setModel}
            />

            <div className="flex gap-2 justify-end">
                <Button
                    variant="outline"
                    onClick={handleCancel}
                >
                    Cancel
                </Button>
                <Button
                    variant="default"
                    onClick={handleSave}
                >
                    Save
                </Button>
            </div>
        </div>
    );
}