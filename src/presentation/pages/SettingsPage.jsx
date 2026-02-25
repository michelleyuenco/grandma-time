import { useState } from 'react'
import { useChannels, useCategories, useAuth } from '../hooks'
import { Button, IconPicker, ColorPicker, Modal, ChannelIcon, CATEGORY_COLORS } from '../components/common'
import './SettingsPage.css'

// Default channel colors (used when creating new channels)
const CHANNEL_COLORS = [
  '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444',
]

export function SettingsPage({ onBack }) {
  const { familyMember, signOut } = useAuth()
  const { channels, createChannel, updateChannel, deleteChannel } = useChannels()
  const { categories, createCategory, updateCategory, deleteCategory } = useCategories()

  // Channel states
  const [newChannelName, setNewChannelName] = useState('')
  const [newChannelIcon, setNewChannelIcon] = useState('')
  const [isAddingChannel, setIsAddingChannel] = useState(false)
  const [editingChannel, setEditingChannel] = useState(null)
  const [isSavingChannel, setIsSavingChannel] = useState(false)

  // Category states
  const [newCategoryName, setNewCategoryName] = useState('')
  const [newCategoryColor, setNewCategoryColor] = useState(CATEGORY_COLORS[0].color)
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [isSavingCategory, setIsSavingCategory] = useState(false)

  // Channel handlers
  const handleAddChannel = async (e) => {
    e.preventDefault()
    if (!newChannelName.trim()) return

    setIsAddingChannel(true)
    try {
      const nextColor = CHANNEL_COLORS[channels.length % CHANNEL_COLORS.length]
      await createChannel({
        name: newChannelName.trim(),
        icon: newChannelIcon,
        color: nextColor,
      })
      setNewChannelName('')
      setNewChannelIcon('')
    } catch (error) {
      console.error('Error creating channel:', error)
      alert('Failed to create channel. Please try again.')
    } finally {
      setIsAddingChannel(false)
    }
  }

  const handleEditChannel = (channel) => {
    setEditingChannel({
      ...channel,
      newName: channel.name,
      newIcon: channel.icon || '',
    })
  }

  const handleSaveChannel = async () => {
    if (!editingChannel || !editingChannel.newName.trim()) return

    setIsSavingChannel(true)
    try {
      await updateChannel(editingChannel.id, {
        name: editingChannel.newName.trim(),
        icon: editingChannel.newIcon,
      })
      setEditingChannel(null)
    } catch (error) {
      console.error('Error updating channel:', error)
      alert('Failed to update channel. Please try again.')
    } finally {
      setIsSavingChannel(false)
    }
  }

  const handleDeleteChannel = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete the channel "${name}"?`)) {
      try {
        await deleteChannel(id)
      } catch (error) {
        console.error('Error deleting channel:', error)
        alert('Failed to delete channel. Please try again.')
      }
    }
  }

  // Category handlers
  const handleAddCategory = async (e) => {
    e.preventDefault()
    if (!newCategoryName.trim()) return

    setIsAddingCategory(true)
    try {
      await createCategory({
        name: newCategoryName.trim(),
        color: newCategoryColor,
      })
      setNewCategoryName('')
      // Cycle to next color for convenience
      const currentIndex = CATEGORY_COLORS.findIndex(c => c.color === newCategoryColor)
      const nextIndex = (currentIndex + 1) % CATEGORY_COLORS.length
      setNewCategoryColor(CATEGORY_COLORS[nextIndex].color)
    } catch (error) {
      console.error('Error creating category:', error)
      alert('Failed to create category. Please try again.')
    } finally {
      setIsAddingCategory(false)
    }
  }

  const handleEditCategory = (category) => {
    setEditingCategory({
      ...category,
      newName: category.name,
      newColor: category.color,
    })
  }

  const handleSaveCategory = async () => {
    if (!editingCategory || !editingCategory.newName.trim()) return

    setIsSavingCategory(true)
    try {
      await updateCategory(editingCategory.id, {
        name: editingCategory.newName.trim(),
        color: editingCategory.newColor,
      })
      setEditingCategory(null)
    } catch (error) {
      console.error('Error updating category:', error)
      alert('Failed to update category. Please try again.')
    } finally {
      setIsSavingCategory(false)
    }
  }

  const handleDeleteCategory = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete the category "${name}"?`)) {
      try {
        await deleteCategory(id)
      } catch (error) {
        console.error('Error deleting category:', error)
        alert('Failed to delete category. Please try again.')
      }
    }
  }

  return (
    <div className="settings-page">
      <div className="settings-page__topbar">
        <div className="settings-page__topbar-left">
          <button type="button" className="settings-page__back" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 4L6 10L12 16" />
            </svg>
            Back
          </button>
          <h1 className="settings-page__title">Settings</h1>
        </div>
        <div className="settings-page__topbar-right">
          <span className="settings-page__user">
            <span
              className="settings-page__user-dot"
              style={{ backgroundColor: familyMember?.color }}
            />
            {familyMember?.name}
          </span>
          <button className="settings-page__signout" onClick={signOut}>
            Sign Out
          </button>
        </div>
      </div>

      <div className="settings-page__content">
        {/* Channels Section */}
        <section className="settings-page__section">
          <h2 className="settings-page__section-title">Channels</h2>
          <p className="settings-page__section-description">
            Channels represent where your content will be published. Each channel has a unique icon for easy identification.
          </p>

          <div className="settings-page__list">
            {channels.map((channel) => (
              <div key={channel.id} className="settings-page__item settings-page__item--channel">
                <div className="settings-page__item-info">
                  <span
                    className="settings-page__item-dot"
                    style={{ backgroundColor: channel.color }}
                  />
                  {channel.icon && (
                    <span className="settings-page__item-icon">
                      <ChannelIcon iconId={channel.icon} />
                    </span>
                  )}
                  <span className="settings-page__item-name">{channel.name}</span>
                </div>
                <div className="settings-page__item-actions">
                  <button
                    className="settings-page__item-edit"
                    onClick={() => handleEditChannel(channel)}
                    aria-label={`Edit ${channel.name}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M11.5 2.5L13.5 4.5M2 14L3.5 8.5L12 2L14 4L5.5 12.5L2 14Z" />
                    </svg>
                  </button>
                  <button
                    className="settings-page__item-delete"
                    onClick={() => handleDeleteChannel(channel.id, channel.name)}
                    aria-label={`Delete ${channel.name}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 4L12 12M12 4L4 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form className="settings-page__add-form settings-page__add-form--channel" onSubmit={handleAddChannel}>
            <div className="settings-page__add-row">
              <input
                type="text"
                className="settings-page__add-input"
                placeholder="Channel name..."
                value={newChannelName}
                onChange={(e) => setNewChannelName(e.target.value)}
                disabled={isAddingChannel}
              />
            </div>
            <div className="settings-page__add-row">
              <div className="settings-page__icon-picker-wrapper">
                <IconPicker
                  value={newChannelIcon}
                  onChange={setNewChannelIcon}
                  disabled={isAddingChannel}
                />
              </div>
              <Button
                type="submit"
                size="small"
                disabled={!newChannelName.trim() || isAddingChannel}
              >
                {isAddingChannel ? 'Adding...' : 'Add Channel'}
              </Button>
            </div>
          </form>
        </section>

        {/* Categories Section */}
        <section className="settings-page__section">
          <h2 className="settings-page__section-title">Categories</h2>
          <p className="settings-page__section-description">
            Categories help organize your content by topic or type. Each category has a unique color shown in the calendar.
          </p>

          <div className="settings-page__list">
            {categories.map((category) => (
              <div key={category.id} className="settings-page__item settings-page__item--category">
                <div className="settings-page__item-info">
                  <span
                    className="settings-page__item-color-block"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="settings-page__item-name">{category.name}</span>
                </div>
                <div className="settings-page__item-actions">
                  <button
                    className="settings-page__item-edit"
                    onClick={() => handleEditCategory(category)}
                    aria-label={`Edit ${category.name}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M11.5 2.5L13.5 4.5M2 14L3.5 8.5L12 2L14 4L5.5 12.5L2 14Z" />
                    </svg>
                  </button>
                  <button
                    className="settings-page__item-delete"
                    onClick={() => handleDeleteCategory(category.id, category.name)}
                    aria-label={`Delete ${category.name}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 4L12 12M12 4L4 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form className="settings-page__add-form settings-page__add-form--category" onSubmit={handleAddCategory}>
            <div className="settings-page__add-row">
              <input
                type="text"
                className="settings-page__add-input"
                placeholder="Category name..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                disabled={isAddingCategory}
              />
            </div>
            <div className="settings-page__add-row">
              <div className="settings-page__color-picker-wrapper">
                <ColorPicker
                  value={newCategoryColor}
                  onChange={setNewCategoryColor}
                  disabled={isAddingCategory}
                />
              </div>
              <Button
                type="submit"
                size="small"
                disabled={!newCategoryName.trim() || isAddingCategory}
              >
                {isAddingCategory ? 'Adding...' : 'Add Category'}
              </Button>
            </div>
          </form>
        </section>
      </div>

      {/* Edit Channel Modal */}
      <Modal
        isOpen={!!editingChannel}
        onClose={() => !isSavingChannel && setEditingChannel(null)}
        title="Edit Channel"
        size="small"
      >
        {editingChannel && (
          <div className="settings-page__edit-form">
            <div className="settings-page__edit-field">
              <label className="settings-page__edit-label">Name</label>
              <input
                type="text"
                className="settings-page__edit-input"
                value={editingChannel.newName}
                onChange={(e) => setEditingChannel({ ...editingChannel, newName: e.target.value })}
                disabled={isSavingChannel}
                autoFocus
              />
            </div>
            <div className="settings-page__edit-field">
              <label className="settings-page__edit-label">Icon</label>
              <IconPicker
                value={editingChannel.newIcon}
                onChange={(icon) => setEditingChannel({ ...editingChannel, newIcon: icon })}
                disabled={isSavingChannel}
              />
            </div>
            <div className="settings-page__edit-actions">
              <Button variant="secondary" onClick={() => setEditingChannel(null)} disabled={isSavingChannel}>
                Cancel
              </Button>
              <Button onClick={handleSaveChannel} disabled={!editingChannel.newName.trim() || isSavingChannel}>
                {isSavingChannel ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Category Modal */}
      <Modal
        isOpen={!!editingCategory}
        onClose={() => !isSavingCategory && setEditingCategory(null)}
        title="Edit Category"
        size="small"
      >
        {editingCategory && (
          <div className="settings-page__edit-form">
            <div className="settings-page__edit-field">
              <label className="settings-page__edit-label">Name</label>
              <input
                type="text"
                className="settings-page__edit-input"
                value={editingCategory.newName}
                onChange={(e) => setEditingCategory({ ...editingCategory, newName: e.target.value })}
                disabled={isSavingCategory}
                autoFocus
              />
            </div>
            <div className="settings-page__edit-field">
              <label className="settings-page__edit-label">Color</label>
              <ColorPicker
                value={editingCategory.newColor}
                onChange={(color) => setEditingCategory({ ...editingCategory, newColor: color })}
                disabled={isSavingCategory}
              />
            </div>
            <div className="settings-page__edit-actions">
              <Button variant="secondary" onClick={() => setEditingCategory(null)} disabled={isSavingCategory}>
                Cancel
              </Button>
              <Button onClick={handleSaveCategory} disabled={!editingCategory.newName.trim() || isSavingCategory}>
                {isSavingCategory ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
