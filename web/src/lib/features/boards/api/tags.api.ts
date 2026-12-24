import type { ApiEvent } from '#lib/core/types/api.ts';
import type { Result } from '#lib/core/types/app.ts';
import { BaseService } from '#lib/core/base.service.ts';
import type {
  CreateTagRequest,
  CreateTagResponse,
  GetBoardByIdResponse,
  UpdateTagRequest,
  UpdateTagResponse
} from '#lib/features/boards/types/boards.api.ts';

export class TagsService extends BaseService {
  getTags(boardId: number, event?: ApiEvent): Promise<Result<GetBoardByIdResponse.TagDto[]>> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${boardId}/tags`, { method: 'GET' }, event)
    );
  }

  createTag(boardId: number, request: CreateTagRequest): Promise<Result<CreateTagResponse>> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${boardId}/tags`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  updateTag(
    boardId: number,
    tagId: number,
    request: UpdateTagRequest
  ): Promise<Result<UpdateTagResponse>> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${boardId}/tags/${tagId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })
    );
  }

  deleteTag(boardId: number, tagId: number): Promise<Result> {
    return this.handleResponse(
      this.apiClient.fetch(`boards/${boardId}/tags/${tagId}`, { method: 'DELETE' })
    );
  }
}
